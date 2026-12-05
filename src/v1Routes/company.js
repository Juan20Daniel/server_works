const express = require('express');
const router = express.Router();
const companyController = require('../controllers/company');
const companySchema = require('../schemas/company.schema');
const { ROLES } = require('../constants');
const { UPLOAD_POLICIES } = require('../constants');
const {
    autenticate,
    authorize,
    validateField,
    uploadImage
} = require('../middlewares');

router.get('/', 
    autenticate,
    authorize([ROLES.USER, ROLES.ADMIN]),
    validateField(companySchema.getSchema),
    companyController.getCompanies
);

router.post('/',
    autenticate,
    authorize([ROLES.USER, ROLES.ADMIN]),
    uploadImage(UPLOAD_POLICIES.COMPANY_LOGO),
    validateField(companySchema.createSchema),
    companyController.createCompany
);

router.patch('/:companyId', 
    autenticate,
    authorize([ROLES.USER, ROLES.ADMIN]),
    uploadImage(UPLOAD_POLICIES.COMPANY_LOGO),
    validateField(companySchema.updateSchema),
    companyController.updateCompany
)

module.exports = router;