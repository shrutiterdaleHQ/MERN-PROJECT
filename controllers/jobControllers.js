import Job from '../models/jobModel.js';
import { StatusCodes } from 'http-status-codes';
import {notFoundError} from '../errors/customErrors.js'
import mongoose from 'mongoose';
import day from 'dayjs';
import { JOB_SORT_BY } from '../utils/constants.js';


export const getAllJobs = async (req, res) => {

  const {search ,jobStatus, jobType, sortBy} = req.query;
  let jobObject = {createdBy: req.user.userId}

  //query
  if(search) {
    jobObject.$or = [
      {position : {$regex : search, $options: 'i'}},
      {company : {$regex : search, $options: 'i'}},
      {city : {$regex : search, $options: 'i'}},
  ];
  }

  if(jobStatus && jobStatus != 'all'){
    jobObject.jobStatus = jobStatus;
  }

  if(jobType && jobType!= 'all'){
    jobObject.jobType = jobType;
  }

  const sortKey = JOB_SORT_BY[sortBy] || JOB_SORT_BY.newest;

  //Pagination
   const limit = Number(req.query.limit) || 2;
   const currentPage = Number(req.query.currentPage) || 1;
   const skip =  (currentPage - 1 )* limit ;
  console.log('current page in server is ',  Number(req.query.currentPage));
  const jobs = await Job.find(jobObject).sort(sortKey).skip(skip).limit(limit);
  const totalJobCount = await Job.countDocuments(jobObject);
  const numOfPages = Math.ceil(totalJobCount/limit);

  if(!jobs) 
  res.status(StatusCodes.BAD_REQUEST).json('no jobs founds'+ jobs);

  res.status(StatusCodes.OK).json({jobs, totalJobCount,numOfPages,currentPage});
};

export const getJobwithId = async (req, res) => {
  const findJob = await Job.findById(req.params.id);
  res.status(StatusCodes.OK).json({ message: 'Found job with details' , findJob});
};

export const createJob = async (req, res) => {
  const { position, company, jobLocation, jobStatus, jobType } = req.body;  
  const job = await Job.create({
    position,
    company,
    jobLocation,
    jobStatus,
    jobType,
    createdBy: req.user.userId
  });
res.status(StatusCodes.CREATED).json('Created Job is '+ { job })
};

export const editJob = async (req, res) => {
  const findJob =  await Job.findByIdAndUpdate(req.params.id, req.body, {new: true});
  res.status(StatusCodes.OK).json({ message: 'Job updated successfully', job: findJob });
};

export const deleteJob = async (req, res) => {
  const removeJob = await Job.findByIdAndDelete(req.params.id);
  res.status(StatusCodes.OK).json({ message: 'Job successfully deleted' });
};


export const showStats = async (req , res) =>  {
  let fetchedStats = await Job.aggregate([
    { $match : {createdBy : req.user._id }},
    {$group : {_id : '$jobStatus', count: {$sum : 1}}}
  ]);

  fetchedStats = fetchedStats.reduce ( (acc, curr) => {
    const {_id: title, count } = curr;
    acc[title] = count;
    return acc;
  },{});

    const defaultStatValues = {
      pending : fetchedStats.pending || 0,
      interview : fetchedStats.interview || 0,
      decliened : fetchedStats.declined || 0, 
    }

    console.log('Default statistic values are '+ defaultStatValues);

    let monthlyApplications = await Job.aggregate([
      { $match: { createdBy : req.user._id } },
      { $group: {
              _id : { year : { $year: '$createdAt' }, month: { $month : '$createdAt'},
              count: { $sum : 1 }, }
                }
      },
      { $sort :   {'id.year' : -1 ,'id.month' : -1} }, 
      { $limit : 10}
    ]);

    monthlyApplications = monthlyApplications.map ( (item) => {
      const {id :{ year , month} , count} = item;
      const monthYearString = day().month(month -1 ).year(year).format('MMM YY');

      return { monthYearString , count};
    })
    .reverse(); //reverse is used because the values are returned like oldest last and newest first , in front-end we want to display other way round 



res.send(StatusCodes.OK).json(defaultStatValues);

}