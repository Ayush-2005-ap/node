const express = require('express');
const router = express.Router();

const { handleGetAllUser, handleGetAllUserById, handlePostUser, handlePatchById, handleDeleteById } = require('../controllers/user')


router.route('/').get(handleGetAllUser).post(handlePostUser);

// router.get('/',handleGetAllUser);

router.route('/:id').get(handleGetAllUserById).patch(handlePatchById).delete(handleDeleteById);

// router.get('/:id', handleGetAllUserById);

// router.post('/', handlePostUser);

// router.patch('/:id', handlePatchById);

// router.delete('/:id', handleDeleteById);


module.exports = router; 