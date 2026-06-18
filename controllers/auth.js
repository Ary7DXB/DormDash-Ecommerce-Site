const jwt = require('jsonwebtoken'); 
const bcrypt = require('bcryptjs');

const mysql = require('mysql');

const db = mysql.createConnection({
    host : process.env.DATABASE_HOST,
    user : process.env.DATABASE_USER,
    password : process.env.DATABASE_PASSWORD,
    database : process.env.DATABASE
});

// exports.Login = async (req,res) => {
//     try {
//         const email = req.body.email;
//         const password = req.body.password;

//         if (!email || !password) {
//             return res.status(400).render('Login',{
//                 message : 'Please Provide an Email and Password'
//             })
//         }

//         db.query('SELECT * FROM accounts WHERE email = ?', [email], async(error,results) => {
//             console.log(results);
//             if (!results || !(await bcrypt.compare(password,results[0].password))) {
//                 res.status(401).render('login',{
//                     messege : 'Email or Password is Incorrect'
//                 })
//             }

//             else {
//                 const id = results[0].id;

//                 const token = jwt.sign({id}, process.env.JWT_SECRET,{
//                     expiresIn : process.env.JWT_EXPIRES_IN
//                 });
                
//                 console.log("The Token Is:" + token);

//                 const cookieOptions = {
//                     expires : new Date (
//                         Date.now() + process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000
//                     ),

//                     httpOnly : true

//                 }
                
//                 res.cookie('jwt',token,cookieOptions);
//                 res.status(200).redirect("/Account");

//             }
//         })


//     }

//     catch (error) {
//         console.log(error);
//     }

// }

exports.Registration = (req,res) => {
    console.log(req.body);

    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    const address = req.body.address;
    const grades = req.body.grades;
    const email = req.body.email;
    const password = req.body.password;
    const passwordConfirm = req.body.passwordConfirm;

    db.query('SELECT email FROM accounts WHERE email = ?',[email],async (error,result) => {
        if (error) {
            console.log(error);

        }

        if (result.length > 0) {
            return res.render('Registration'), {
                message : 'This Email is Already Taken'
            }
        }

        else if (password !== passwordConfirm) {
            return res.render('Registration',{
                message : 'Passwords Do Not Match'
            });
        }

        let hashedPassword = await bcrypt.hash(password,8);
        console.log(hashedPassword);

        db.query('INSERT INTO accounts SET?',{firstName : firstName,lastName : lastName,address : address,
            grades : grades,email : email,password : hashedPassword}, (error,results) => {
                if (error) {
                    console.log(error);
                }

                else {
                    console.log(results);
                    return res.render('Registration',{
                        message : 'User Registered'
                    });
                }
            })
    });

    res.send("Form Submitted");
};

// exports.logout = async (req,res) => {
//     res.cookie('jwt','logout', {
//         expires : new Date(Date.now() + 2*1000),
//         httpOnly : true
//     });

//     res.status(200).redirect('/');
// }

// exports.isLoggedIn = async (req,res,next) => {
//     if (req.cookies.jwt) {
//         try {
//             const decoded = await promisify(jwt.verify)(req.cookies.jwt, process.env.JWT_SECRET);
            
//             console.log(decoded);

//             db.query('SELECT * FROM accounts WHERE id = ?',[decoded.id], (error,results) => {
//                 console.log(result);

//                 if (!results) {
//                     return next();
//                 }

//                 req.user = results[0];
//                 console.log("user is")
//                 console.log(req.user);
//                 return next();
//             });


//         }
         
//         catch (error) {
//             console.log(error);
//             return next();
//         }

//     }

//     else {
//         next();
//     }
// }