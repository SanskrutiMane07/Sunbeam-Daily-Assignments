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

async function getAllUsers(){
    const [res] = await conn.execute("select * from users")
    return [res]

}
async function getUserById(id){
    const sql = "select * from users where user_id = ?"
    const [res] = await conn.execute(sql,[id])
    return res[0] || 0

}
async function getUserByEmail(email){
    const sql = "select * from users where email = ?"
    const [res] = await conn.execute(sql,[email])
    return res[0] || 0

}

async function createUser(name,email,pass,ph,des,role,sts){
    // const sql = "INSERT INTO users (name, email, password, phone, designation, role, status)VALUES(?,?,?,?,?,?,?)"
    // conn.execute(sql,[name,email,pass,ph,des,role,sts])
    const [res] =await conn.execute("select user_id from users where name='harsh'")
    console.log(res);
    return res||0
}
async function updateUser(userId, name, phone, designation){
    const sql= "update users set name=?,phone=?,designation=? where user_id=?"
    const [res] = await conn.execute(sql,[name,phone,designation,userId])
    return res.affectedRows
}
async function updateStatus(userId,status){
    const sql = 'update users set status=? where user_id=?'
    const [res]=await conn.execute(sql,[status,userId])
     return res.affectedRows

}
async function deleteUser(userId){
    const sql = 'delete from users where user_id=?'
    const [res]=await conn.execute(sql,[userId])
     return res.affectedRows

}
async function main(){
    try{
        // ---------- get all users ------------
        // const [res] = await getAllUsers()
        // console.log(res)

        //------------ get user by id ---------
        // const res1 = await getUserById(10)
        // if(res1!=0){
        //     console.log(res1)
        // }
        // else{
        //     console.log("user not found")
        // }

        //---------- get user by email-------
        //  const res2 = await getUserByEmail('amit@gmail.com')
        // if(res2!=0){
        //     console.log(res2)
        // }
        // else{
        //     console.log("user not found")
        // }
        
        //------ create user-----------
        // const res3 = await createUser('harsh','harsh@gmail.com','harsh123','9867345623','mern-trainer','staff','active')
        // if(res3 !=0)
        //     console.log(res3)
        // else 
        //     console.log("insertion failed")

        //------------update user-----------
        // const res4= await updateUser(3,'vaish','8965341287','python-trainer')
        // if(res4!=0)
        //     console.log("No of rows affecte:"+res4)
        // else
        //     console.log("updation failed")


        //------update status -------
        // const res5= await updateStatus(4,'inactive')
        // if(res5!=0)
        //     console.log("No of rows affecte:"+res5)
        // else
        //     console.log("updation failed")

        //---------delete user------------
        const res6= await deleteUser(12)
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