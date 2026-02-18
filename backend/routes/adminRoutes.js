import express from 'express'
import { addingCourse, getCourse, loginAdmin } from '../controller/Admincontroller'
const router  = express()

router.post('/adminLogin',loginAdmin)
router.post('/addingCourse',addingCourse)
router.get('/adminLogin',getCourse)


export default router