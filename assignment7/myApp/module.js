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


async function getAllModules(){
    const [res] = await conn.execute("select * from modules")
    return [res]

}
async function getModuleById(id){
    const [res] = await conn.execute("select * from modules where module_id = ?",[id])
    return res || 0

}
async function getModulesByCourse(courseId){
     const [res] = await conn.execute("select * from modules where course_id = ?",[courseId])
    return res || 0

}
async function createModule(id,name,desc,hrs){
    const sql = "INSERT INTO modules (course_id, module_name, description, planned_hours)VALUES(?,?,?,?)"
    await conn.execute(sql,[id,name,desc,hrs])
    const [res] =await conn.execute("select module_id from modules where module_name=?",[name])
    return res||0
}
async function updateModule(id,name,desc,totalHrs){
    const sql= "update modules set module_name=?,description=?,planned_hours = ? where module_id=?"
    const [res] = await conn.execute(sql,[name,desc,totalHrs,id])
    return res.affectedRows
}
async function updateStatus(id,status){
    const sql = 'update modules set status=? where module_id=?'
    const [res]=await conn.execute(sql,[status,id])
     return res.affectedRows

}
async function deleteModule(id){
    const [res] = await conn.execute('DELETE FROM modules WHERE module_id = ?',[id])
     return res.affectedRows

}

async function main(){
    try{
        //---------- get all modules ------------
        // const [res] = await getAllModules()
        // console.log(res)

          //------------ get user by id ---------
        // const res1 = await getModuleById(6)
        // if(res1!=0){
        //     console.log(res1)
        // }
        // else{
        //     console.log("module not found")
        // }

        //---------- get user by courseId-------
        //  const res2 = await getModulesByCourse(3)
        // if(res2!=0){
        //     console.log(res2)
        // }
        // else{
        //     console.log("module not found")
        // }

        // ------------- create module-----------
        // const res3 = await createModule(4,"subqueries","xyzzzzzzzzzz",10)
        // if(res3 !=0)
        //     console.log(res3)
        // else 
        //     console.log("insertion failed")


         //------------update course-----------
        // const res4= await updateModule(3,"php basics","xyzzzzz",8)
        // if(res4!=0)
        //     console.log("No of rows affecte:"+res4)
        // else
        //     console.log("updation failed")

        //------update status -------
        // const res5= await updateStatus(10,'completed')
        // if(res5!=0)
        //     console.log("No of rows affecte:"+res5)
        // else
        //     console.log("updation failed")

        //---------delete user------------
        const res6= await deleteModule(14)
        if(res6!=0)
            console.log("No of rows affecte:"+res6)
        else
            console.log("updation failed")




    }catch(err){
        console.log(err)
    }
    finally{
        await conn.end()
    }
}
main()