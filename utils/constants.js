export const JOB_STATUS = {
    PENDING :'pending',
    INTERVIEW: 'interview',
    DECLINED:'declined'

}

export const JOB_TYPE = {
    FULL_TIME :'full-time',
    PART_TIME:'part-time', 
    INTERNSHIP:'internship',
}

export const JOB_SORT_BY = {
    NEWEST_FIRST: 'newest',
    OLDEST_FIRST:'oldest',
    ASCENDING:'a-z',
    DESCENDING:'z-a',
}

export const MAPPED_SORt_KEY= {
    newest :'-createdAt',
    oldest : 'createdAt',
    'a-z' : 'position',
    'z-a' : '-position'
}

export const ROLES = {
    USER :'user', 
    ADMIN : 'admin'
}