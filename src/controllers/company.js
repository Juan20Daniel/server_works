const asyncHandler = require("../utils/asyncHandler");
const companyServices = require('../services/company');

const getCompanies = asyncHandler(async (req, res) => {
    const result = await companyServices.get(
        req.validatedQuery
    );
    
    res.status(200).json({
        message: 'Lista de empresas por creador',
        ...result,
    });
});

const createCompany = asyncHandler(async (req, res) => {
    const company = await companyServices.create(
        req.user,
        req.body,
        req.file
    );
    
    res.status(201).json({
        message: 'Empresa creada',
        company: company
    });
});

const updateCompany = asyncHandler(async (req, res) => {
    
    res.status(201).json({
        message: 'Empresa actualizada',
        body:req.body
    });
})

module.exports = {
    createCompany,
    getCompanies,
    updateCompany
}