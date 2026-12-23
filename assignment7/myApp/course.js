const mysql = require('mysql2/promise')
const env = require('dotenv')
env.config()

const conn = mysql.createPool({
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_DATABASE,
    connectionLimit:15,
    waitForConnections:true
})

async function getAllCourses(){
    const [res] = await conn.execute("select * from courses")
    return [res]

}
async function getCourseById(id){
    const sql = "select * from courses where course_id = ?"
    const [res] = await conn.execute(sql,[id])
    return res[0] || 0

}

async function createCourse(name,desc,start,end,totalHrs){
    const sql = "INSERT INTO courses (course_name,description,start_date,end_date,total_planned_hours)VALUES(?,?,?,?,?)"
    await conn.execute(sql,[name,desc,start,end,totalHrs])
    const [res] =await conn.execute("select course_id from courses where course_name=?",[name])
    return res||0
}
async function updateCourse(id,name,desc,start,end,totalHrs){
    const sql= "update courses set course_name=?,description=?,start_date=?,end_date=?,total_planned_hours = ? where course_id=?"
    const [res] = await conn.execute(sql,[name,desc,start,end,totalHrs,id])
    return res.affectedRows
}
async function updateStatus(id,status){
    const sql = 'update courses set status=? where course_id=?'
    const [res]=await conn.execute(sql,[status,id])
     return res.affectedRows

}
async function deleteCourse(id){
    await conn.execute('DELETE FROM modules WHERE course_id = ?',[id])
    const sql = 'delete from courses where course_id=?'
    const [res]=await conn.execute(sql,[id])
     return res.affectedRows

}
async function getCoursesByStatus(status){
    const [res]= await conn.execute('select * from courses where status=?',[status])
    return res||0
}
async function main(){
    try{
           // ---------- get all courses ------------
        // const [res] = await getAllCourses()
        // console.log(res)

          //------------ get user by id ---------
        // const res1 = await getCourseById(4)
        // if(res1!=0){
        //     console.log(res1)
        // }
        // else{
        //     console.log("user not found")
        // }

         //------ create course-----------
        // const res2 = await createCourse('mern','mern course including mongo,express,react,node','2026-12-12', '2027-01-01', 90)
        // if(res2 !=0)
        //     console.log(res2)
        // else 
        //     console.log("insertion failed")


         //------------update course-----------
        // const res3= await updateCourse(3,'python','xyzzzzz','2027-01-12','2027-02-12',120)
        // if(res3!=0)
        //     console.log("No of rows affecte:"+res3)
        // else
        //     console.log("updation failed")


        //------update status -------
        // const res4= await updateStatus(4,'completed')
        // if(res4!=0)
        //     console.log("No of rows affecte:"+res4)
        // else
        //     console.log("updation failed")

        //---------delete user------------
        // const res5= await deleteCourse(5)
        // if(res5!=0)
        //     console.log("No of rows affecte:"+res5)
        // else
        //     console.log("updation failed")

        //------get course by status--------
        const res6= await getCoursesByStatus('ongoing')
        if(res6 !=0)
            console.log(res6)
        else
            console.log("data not found")


    }catch(err){
        console.log(err)
    }
    finally{
        await conn.end()
    }
}
main()