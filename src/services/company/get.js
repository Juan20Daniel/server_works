const { storage } = require('../../dependencies');
const Company = require('../../models/Company');

const get = async (query) => {
    let limit = query.limit;
    let page = 1;
   
    const where = {
        isActive:query.active??true
    }
    if(query.createdBy) {
        where.createdBy = query.createdBy;
    }

    if(query.page) {
        page = query.page <= 0 
            ? 1
            : query.page
    }

    const companies = await Company.find(where)
        .sort({_id:-1})
        .select('-__v')
        .limit(limit+1)
        .skip((page - 1) * limit)
        .lean() //Para que me devuelba un objeto plano y no un documento

    const hasMore = companies.length > limit;
    if(hasMore) companies.pop();
     
    const promisesCompanyes = companies.map(async (company) => ({
        ...company,
        logo: {
            ...company.logo,
            url: company.logo.url
                ?  await storage.getFileUrl({key:`companyLogo/${company.logo.url}`})
                :  undefined
        }
    }));
    
    const result = await Promise.all(promisesCompanyes);
    return {
        nextPage: Number(page)+1,
        limit: Number(limit),
        hasMore,
        companies: result,
    }
}

module.exports = get;

