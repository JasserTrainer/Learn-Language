//js hint version 6
//import Librarys for BackEnd Parts
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const express=require('express');
const mongoose=require('mongoose');
const session=require("express-session")
const passport=require("passport")
const passmong=require("passport-local-mongoose")
var cookieParser = require('cookie-parser');
const multer=require('multer')
const bodyparser=require("body-parser")
var alert = require('alert');
var nodemailer = require('nodemailer');
//****************************************************************** */
const { response } = require('express');
//Create The Local Server
var app=express();
//The Database Connected Code
var url="mongodb+srv://jasser:pkVys5Smv8Qyc1tf@clusterone.cwb9y.mongodb.net/Learning?retryWrites=true";
mongoose.connect(url, {
   useNewUrlParser: true,
   useCreateIndex: true,
   useUnifiedTopology: true,
   useFindAndModify: false
})
.then(()=>{
    console.log('Database Connected Success')
})
.catch((err)=>{
    console.log(`there is a problem with ${err.message}`);
    process.exit(-1)
});
//************************************************************************ */
//Session Code
app.set('view engine', 'ejs');
app.use(cookieParser())
app.use(express.static('views'));
app.use(express.static('public'));
app.use(passport.initialize());
app.use(session({
      name:"WebSiteSession",
      secret: 'secret',
      resave: false,
      saveUninitialized:true,
      cookie:{
      name:"webcookies",
      maxAge:1000*60*60*6,
      sameSite:false,
      secure:false,
      httpOnly:false
    }
  }));
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extended:true}));
  //deifine storage
const storage=multer.diskStorage({
  destination:function(request,file,callback){
    callback(null,'public/uploads');
  },
  filename:function(request,file,callback){
  callback(null,Date.now() + file.originalname);
  },
  });
  //upload parameters
  const upload = multer({
    dest: storage,
    storage: storage,
    limits: {
      fileSize: 1024 * 1024*500,
      },
});  

//Varible For Path and Session
var path2 = __dirname +'/views/';
var login=false;
var mainCokiees;
var loginText="Login";
var routers="/login";
var cre="Create Account"
var roite="/signup"
var actualQuestions=new Array(25);
var page=1,end=5,star=1; 
var myroroCou=new Array();
var names=new Array();
var cid= new Array();
var examPageButtonText="Next Page";
var words=['Hello','Whats Your Name ?','How Are You ?','Thank You ?',' My name is  ......']
//********************************************************************** */
//Define The Database Schema and Structrue
//****************************************************************************** */
//Schema for Vocablary
const VocablarySchema=new mongoose.Schema({
  Language:String,
  Word:String,
  AudioPath:String
 });
//Link The Schema With Real Objects
const Vocablary=new mongoose.model("Vocablary",VocablarySchema);
//****************************************************************************** */
//Schema for Course
const CourseSchema=new mongoose.Schema({
  Name:String,
  Reasons:String,
  Time:String,
  Level:String,
  Language:String,
  ImageUrl:String,
  AuthorID:String,
  ContentType:String,
  AuthorName:String
 });
//Link The Schema With Real Objects
const Course=new mongoose.model("Course",CourseSchema);
//****************************************************************************** */
//Schema for Question
const QuestionSchema=new mongoose.Schema({
  Level:String,
  Text:String,
  CorrectAnswer:String,
  Answers:[String],
  Language:String
 });
//Link The Schema With Real Objects
const Question=new mongoose.model("Question",QuestionSchema);
//****************************************************************************** */
//Schema for User
const UserSchema=new mongoose.Schema({
  Email:String,
  Password:String,
  Courses:[String],
  Name:String
 });
//Link The Schema With Real Objects
const User=new mongoose.model("User",UserSchema);
//****************************************************************************** */
//Schema for Verfication
const VerficationSchema=new mongoose.Schema({
  UserEmail:String,
  Code:String
 });
//Link The Schema With Real Objects
const Verfication=new mongoose.model("Verfication",VerficationSchema);
//****************************************************************************** */
//Schema for Author
const AuthorSchema=new mongoose.Schema({
  Email:String,
  Password:String,
  Name:String,
  Comments:Number,
  Courses:[String],
  Languages:Number
 });
//Link The Schema With Real Objects
const Author=new mongoose.model("Author",AuthorSchema);
//****************************************************************************** */
//Schema for Lecture
const LectureSchema=new mongoose.Schema({
  Title:String,
  Description:String,
  ContentPath:String,
  Sort:Number,
  CourseID:String,
  Type:String,
  Status:String
 });
//Link The Schema With Real Objects
const Lecture=new mongoose.model("Lecture",LectureSchema);
//****************************************************************************** */
//****************************************************************************** */
const LanguageSchema=new mongoose.Schema({
  Name:String,
  Description:String,
  FlagPath:String,
  Information:String,
  Vocab:[String],
  Record:[String]
 });
//Link The Schema With Real Objects
const Language=new mongoose.model("Language",LanguageSchema);
//****************************************************************************** */
//Application Routes
//Page Number 1
app.get("/",function(req,res){
  res.render(path2+'(1)HomePage.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  }); 
});
app.post("/",function(req,res){

});
//******************************************************************* */
//Page Number 2
app.get("/contact",function(req,res){
  res.render(path2+'(2)ContactPage.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
});
app.post("/contact",function(req,res){
  var transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'ulearnNotifications@gmail.com',
      pass: '171717@u-learn'
    }
  });
  var Text="Hello , This Is A Message From \t"+req.body.fullname+
  "And He Say : \n"+req.body.text+"\n and this is his email if you want to send special message for him : \t "+req.body.email;
  var mailOptions = {
    to: 'jasserbsman1@gmail.com',
    subject:req.body.subject,
    text:Text
  };
  transporter.sendMail(mailOptions, function(error,info){
    if (error) {
      res.redirect("/error");
    }else {
      res.redirect("/")
    }
  });
});
//******************************************************************* */
//Page Number 3
app.get("/courses",function(req,res){
  Language.find({},function(error,data){
    if(data){
       return res.render(path2+'(3)CoursesPage.ejs',{
        text:loginText,
        routes:routers,
        langs:data,
        mmm:cre,
        nnn:roite
      });
    }
  })
});
app.post("/courses",function(req,res){

});
//******************************************************************* */
//Page Number 4
app.get("/details/:courseid",function(req,res){
   //There is a query must be proceed to fill vocabulary table with correct data 
  if(login &&  mainCokiees.role=="User"){
  var courseId=req.params.courseid;
  Language.find({_id:courseId},function(error,data){
    if(data){
       return res.render(path2+'(4)CourseDetailsPage.ejs',{
        text:loginText,
        routes:routers,
        langs2:data,
        vovo:words,
        mmm:cre,
        nnn:roite
      })
    }
  })
}else{
  res.redirect("/login")
}
});
app.post("/details/:courseid",function(req,res){

});
//******************************************************************* */
//Page Number 5
app.get("/step1/:language",function(req,res){
  if(login &&  mainCokiees.role=="User"){
  mainCokiees.selectedLanguage=req.params.language; 
  res.render(path2+'(5)ReasonPage.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
}else{
  res.redirect("/login")
}
});
app.post("/step1",function(req,res){
  mainCokiees.reasons=req.body.resoans; 
  res.redirect("/step2")
});
//******************************************************************* */
//Page Number 6
app.get("/step2",function(req,res){
  if(login &&  mainCokiees.role=="User"){ 
  res.render(path2+'(6)LearnTime.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });}else{
    res.redirect("/login")
  }
});
app.post("/step2",function(req,res){
  var m ,d;
  d=parseInt(req.body.test1)
  m=parseInt(req.body.test2)
var timeinmun=d*m;
if(timeinmun<180){
  mainCokiees.timeInminutes="interval1"
}else if (timeinmun>=180 && timeinmun <360){
  mainCokiees.timeInminutes="interval2"
}else if (timeinmun>=360 && timeinmun<530){
  mainCokiees.timeInminutes="interval3"
}else if(timeinmun>=530 && timeinmun<720){
  mainCokiees.timeInminutes="interval4"
}else if (timeinmun >=720){
  mainCokiees.timeInminutes="interval5"
}else{
  mainCokiees.timeInminutes="non"
}
res.redirect("/step3")
});
//******************************************************************* */
//Page Number 7
app.get("/step3",function(req,res){
  if(login &&  mainCokiees.role=="User"){
  res.render(path2+'(7)LevelPage.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
}else{
  res.redirect("/login")
}
});
app.post("/step3",function(req,res){

});
//******************************************************************* */
//Page Number 8
app.get("/step4/:level",function(req,res){
  if(login &&  mainCokiees.role=="User"){
  mainCokiees.userlevel=req.params.level;
  res.render(path2+'(8)BeforeExam.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });}else{
    res.redirect("/login")
  }
});
app.post("/step4",function(req,res){
});
//******************************************************************* */
//Page Number 9
app.get("/exam",function(req,res){
  if(login &&  mainCokiees.role=="User"){
    // Get The Questions Records
    var quesonLevel;
    var quesAllLevel;
    if(page==1){
        Question.find({Level:mainCokiees.userlevel,
          Language:mainCokiees.selectedLanguage}
          ,function(error,questions){
         if(questions){
          quesonLevel=questions;
          //After Fetch Specific Language & Level Question 
          // Now Fetch All Level Question
          Question.find({Level:"All",
          Language:mainCokiees.selectedLanguage},function(error2,questions2){
            if(questions2){
              quesAllLevel=questions2;
          //After Fetch All Necessary Question Pick 25 Question 
          //To Send It For Users
          //fill the array of questions 
         for(let bo=0;bo<actualQuestions.length;bo++){
           // Generate random number
           const initialRandom = Math.random();
           const multiplied = initialRandom * 100;
           const answer = Math.floor(multiplied);
           //if the number is even read from specific level array
           if(answer%2 ==0){
             const initialRandom2 = Math.random();
             const multiplied2 = initialRandom2 *(quesonLevel.length) ;
             const answer2 = Math.floor(multiplied2);
             actualQuestions[bo]=quesonLevel[answer2];
           }
           //if the number is odd read from all level array
           else{
             const initialRandom3 = Math.random();
             const multiplied3 = initialRandom3 *(quesAllLevel.length) ;
             const answer3 = Math.floor(multiplied3);
             actualQuestions[bo]=quesAllLevel[answer3];
           }
        }
           end=page*5;
           star=end-4;
           res.render(path2+'(9)ExamPage.ejs',{
             text:loginText,
             routes:routers,
             mmm:cre,
             nnn:roite,
             quest:actualQuestions,
             end:end,
             star:star,
             p:page,
             textbut:examPageButtonText
           });
            }
          })
          }
         });
    }
    else{
      res.render(path2+'(9)ExamPage.ejs',{
        text:loginText,
        routes:routers,
        mmm:cre,
        nnn:roite,
        quest:actualQuestions,
        end:end,
        star:star,
        p:page,
        textbut:examPageButtonText
      });
    }
   
}else{
    res.redirect("/login")
  }
});
var arrayofAnswer=new Array();
app.post("/exam",function(req,res){
  if(page==1){
    for(let n=0;n<5;n++){
      if(n==0){
        arrayofAnswer[n]=req.body.qes1
      }
      if(n==1){
        arrayofAnswer[n]=req.body.qes2
      }
      if(n==2){
        arrayofAnswer[n]=req.body.qes3
      }
      if(n==3){
        arrayofAnswer[n]=req.body.qes4
      }
      if(n==4){
        arrayofAnswer[n]=req.body.qes5
      }
    }
  }
  if(page==2){
    for(let n=5;n<10;n++){
      if(n==5){
        arrayofAnswer[n]=req.body.qes6
      }
      if(n==6){
        arrayofAnswer[n]=req.body.qes7
      }
      if(n==7){
        arrayofAnswer[n]=req.body.qes8
      }
      if(n==8){
        arrayofAnswer[n]=req.body.qes9
      }
      if(n==9){
        arrayofAnswer[n]=req.body.qes10
      }
    }
  }
  if(page==3){
    for(let n=10;n<15;n++){
      if(n==10){
        arrayofAnswer[n]=req.body.qes11
      }
      if(n==11){
        arrayofAnswer[n]=req.body.qes12
      }
      if(n==12){
        arrayofAnswer[n]=req.body.qes13
      }
      if(n==13){
        arrayofAnswer[n]=req.body.qes14
      }
      if(n==14){
        arrayofAnswer[n]=req.body.qes15
      }
    }

  }
  if(page==4){
    for(let n=15;n<20;n++){
      if(n==15){
        arrayofAnswer[n]=req.body.qes16
      }
      if(n==16){
        arrayofAnswer[n]=req.body.qes17
      }
      if(n==17){
        arrayofAnswer[n]=req.body.qes18
      }
      if(n==18){
        arrayofAnswer[n]=req.body.qes19
      }
      if(n==19){
        arrayofAnswer[n]=req.body.qes20
      }
    }
  }
  if(page==5){
    for(let n=20;n<25;n++){
      if(n==20){
        arrayofAnswer[n]=req.body.qes21
      }
      if(n==21){
        arrayofAnswer[n]=req.body.qes22
      }
      if(n==22){
        arrayofAnswer[n]=req.body.qes23
      }
      if(n==23){
        arrayofAnswer[n]=req.body.qes24
      }
      if(n==24){
        arrayofAnswer[n]=req.body.qes25
      }
    }
  }
  //Update Content
  if(page<5){
    page++;
    end=page*5;
    star=end-4;
    if(page==5){
      examPageButtonText="Submit All and Finish";
    }
    res.redirect("/exam")
  }else{ 
    page=1;
    examPageButtonText="Next";
    res.redirect("/result")
  }
});
app.get("/skip",function(req,res){
    //Search for Courses 
    var coi=new Array()
    var scourses=new Array()
    var ceco3=new Array()
    Course.find({Reasons:mainCokiees.reasons
      ,Time:mainCokiees.timeInminutes,
      Level:mainCokiees.userlevel,
      Language:mainCokiees.selectedLanguage
    },function(error,courses){
      if(courses){
        if(mainCokiees.reasons=="others"){
            Course.find({
            Reasons:mainCokiees.reasons
            ,Time:mainCokiees.timeInminutes,
            Level:"All",
            Language:mainCokiees.selectedLanguage
          },function(error3,courses3){
            if(courses3){
              ceco3=courses3.concat(courses)
              //here i can render the result to be visible to user
              return res.render(path2+'(24)SuggstedCourses.ejs',{
                text:loginText,
                routes:routers,
                items:ceco3,
                mmm:cre,
                nnn:roite
              });
            }
          })
          
  //**************************************************************************** */
        }else{
          Course.find({Reasons:"others"
          ,Time:mainCokiees.timeInminutes,
          Level:mainCokiees.userlevel,
          Language:mainCokiees.selectedLanguage
        },function(error2,courses2){
          if(courses2){
            coi=courses.concat(courses2)
            Course.find({
             Reasons:mainCokiees.reasons
            ,Time:mainCokiees.timeInminutes,
            Level:"All",
            Language:mainCokiees.selectedLanguage
          },function(error3,courses3){
            if(courses3){
              scourses=coi.concat(courses3)
              //here i can render the result to be visible to user
              return res.render(path2+'(24)SuggstedCourses.ejs',{
                text:loginText,
                routes:routers,
                items:scourses,
                mmm:cre,
                nnn:roite
              });
            }
          })
          }
        })
        }
      }
    })
})
//******************************************************************* */
//Page Number 10
app.get("/result",function(req,res){
  if(login &&  mainCokiees.role=="User"){
    var reso=0;
    // Now We Going To Calculate The Result 
    //1- Compare between actual answer from user and correct Answer
    //2- if the answers matches then it's correct 
    //3- if no matches then its wrong answer
    for(let yoi=0;yoi<25;yoi++){
      if(arrayofAnswer[yoi]==actualQuestions[yoi].CorrectAnswer){
        reso++;
      }else{
        //dont do any thing
      }
    }
    // return the exam page varible to initial state
    page=1;
    examPageButtonText="Next";
    //The First Step is Done 
    //Now move to next step is to suggest some Courses To User 
    // according to the Selected Level and Resons and time for learnning 
    // and the level and The exam Result
    var alternativeLevel;
    var gpa="";
    if(reso<=20){
      gpa="Good"
      //the user poor with specific level 
      // the alternaitave level will be less than the selected level 
      if(mainCokiees.userlevel=="NoExperience"){
        alternativeLevel="no"
      }else if (mainCokiees.userlevel=="Beginner"){
        alternativeLevel="NoExperience";
      }else if (mainCokiees.userlevel=="Intermidaite"){
        alternativeLevel="Beginner";
      }
    }
    else{
      gpa="Very Good";
      if(reso>23){
        gpa="Excellent";
      }
      //suggest upper level  courses
      if(mainCokiees.userlevel=="NoExperience"){
        alternativeLevel="Beginner";
      }else if (mainCokiees.userlevel=="Beginner"){
        alternativeLevel="Intermidaite";
      }else if (mainCokiees.userlevel=="Intermidaite"){
        alternativeLevel="no"
      }
    }
  //Search for Courses 
  var coi=new Array()
  var scourses=new Array()
  var ceco3=new Array()
  Course.find({Reasons:mainCokiees.reasons
    ,Time:mainCokiees.timeInminutes,
    Level:mainCokiees.userlevel,
    Language:mainCokiees.selectedLanguage
  },function(error,courses){
    if(courses){
      if(mainCokiees.reasons=="others"){
          Course.find({
          Reasons:mainCokiees.reasons
          ,Time:mainCokiees.timeInminutes,
          Level:"All",
          Language:mainCokiees.selectedLanguage
        },function(error3,courses3){
          if(courses3){
            ceco3=courses3.concat(courses)
            //here i can render the result to be visible to user
            return res.render(path2+'(10)ResultPage.ejs',{
              text:loginText,
              routes:routers,
              items:ceco3,
              mmm:cre,
              nnn:roite,
              mark:reso,
              avg:gpa
            });
          }
        })
        
//**************************************************************************** */
      }else{
        Course.find({Reasons:"others"
        ,Time:mainCokiees.timeInminutes,
        Level:mainCokiees.userlevel,
        Language:mainCokiees.selectedLanguage
      },function(error2,courses2){
        if(courses2){
          coi=courses.concat(courses2)
          Course.find({
           Reasons:mainCokiees.reasons
          ,Time:mainCokiees.timeInminutes,
          Level:"All",
          Language:mainCokiees.selectedLanguage
        },function(error3,courses3){
          if(courses3){
            scourses=coi.concat(courses3)
            //here i can render the result to be visible to user
            return res.render(path2+'(10)ResultPage.ejs',{
              text:loginText,
              routes:routers,
              items:ceco3,
              mmm:cre,
              nnn:roite,
              mark:reso,
              avg:gpa
            });
          }
        })
        }
      })
      }
    }
  })
}else{
    res.redirect("/login")
  }
});
app.post("/result",function(req,res){

});
//******************************************************************* */
//Page Number 11
app.get("/login",function(req,res){
  res.render(path2+'(11)LoginPage.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
});
var mainCokiees;
app.post("/login",function(req,res){
  mainCokiees=req.cookies;
  if(req.body.remember == "admin"){
    //login As Admin 
    Author.findOne({Email:req.body.uname,Password:req.body.psw},function(err,data){
      if(!err){
        mainCokiees.person=data;
        mainCokiees.login=true;
        mainCokiees.role="Admin";
        login=true;
        res.app.set("id",mainCokiees.person)
        res.redirect("/admin")
      }else{
        alert("There An Error Please Try Again");
      }
    });
  }else{
    mainCokiees=req.cookies;
   //Login As User
   User.findOne({Email:req.body.uname,Password:req.body.psw},function(err,data){
    if(data){
      mainCokiees.person=data;
      mainCokiees.login=true;
      mainCokiees.role="User";
      login=true;
      loginText="Logout";
      routers="/userlogout";
      cre="My Courses"
      roite="/myCourses"
      res.app.set("id",mainCokiees.person.id)
      res.redirect("/courses")
    }else{
      alert("There An Error Please Try Again");
    }
  });
  }

});
//******************************************************************* */
//Page Number 12
app.get("/resetPass",function(req,res){
  res.render(path2+'(12)ResetPassword-1.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
});
app.post("/resetPass",function(req,res){
  var t=Math.floor(100000 + Math.random() * 900000)
  var Useremail=req.body.useremail;
  const newcode=new Verfication({
    UserEmail:req.body.useremail,
    Code:t
   });
   Verfication.collection.insertOne(newcode,function(err,response){
    if(response){
      res.app.set("email",req.body.useremail);
      var transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'ulearnNotifications@gmail.com',
          pass: '171717@u-learn'
        }
      });
      var mailOptions = {
        to:Useremail,
        subject:"Verification Code",
        text:"Use This Code To Reset Your Password \n"+t+"\n Don't Share This Code with Anyone"
      };
      transporter.sendMail(mailOptions, function(error, info){
        if (error) {
          console.log(error);
          res.redirect("/error");
        }else {
          res.redirect("/resetPass2")
        }
      });
    }else{
      alert("No Data");
    }
   });
});
//******************************************************************* */
//Page Number 13
app.get("/resetPass2",function(req,res){
  res.render(path2+'(14)ResetPassword-2.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
});
app.post("/resetPass2",function(req,res){
  var email=res.app.get("email")
  var code,newPass,confirmPass;
  code=req.body.code
  newPass=req.body.newpass
  confirmPass=req.body.confirmspass
  // first thing check if the password
  if(newPass === confirmPass){
    //then after we check password going to check if the entered code is correcr
      Verfication.findOne({
      UserEmail:email,
      Code:code},function(error,data){
      if(data){
        //here do the reset password
        User.updateOne({Email:email},{
          $set:
          {
            Password:newPass
          }
        },function(err,data){
          if(err){
            console.log("Failed")
            console.log(err);
            res.redirect("/error");
          }else{
            console.log("Updated Sucess")
            res.redirect("/login")
          }
        })
      }
      });
  }
});
//******************************************************************* */
//Page Number 14
app.get("/signup",function(req,res3){
  res3.render(path2+'(13)CreateAccount.ejs',{
    text:loginText,
    routes:routers,
    mmm:cre,
    nnn:roite
  });
});
app.post("/signup",function(req,res3){
  const newUser=new User({
    Email:req.body.email,
    Password:req.body.password,
    Courses:[],
    Name:req.body.fname + req.body.uname
   });
   User.collection.insert(newUser,function(err,res){
     if(!err){
       res3.redirect("/")
     }else{
      alert('Something Went Wrong !');
     }
   })
});
//******************************************************************* */
//Page Number 15
app.get("/myCourses",function(req,res){
  if(login &&  mainCokiees.role=="User"){
    User.find({Email:mainCokiees.person.Email},function(error,foda){
      if(foda){
        for(let x=0;x<foda[0].Courses.length;x++){
          Course.findOne({_id:foda[0].Courses[x]},function(err,course){
            if(course){
              myroroCou[x]=course
            }
          })
        }
        Course.find({},function(nono,sona){
          if(sona){
            return res.render(path2+'(15)UserCourse.ejs',{
              text:loginText,
              routes:routers,
              mmm:cre,
              nnn:roite,
              myone:myroroCou
            });
          }
        })
      }
    })
}else{
    res.redirect("/login")
  }
});
app.post("/myCourses",function(req,res){

});
//******************************************************************* */
//Page Number 16
app.get("/admin",function(req,res){
  var data=req.app.get("id");
  var name,title,languages,courses;
  title="Teacher";
  if(login &&  mainCokiees.role=="Admin"){
    if(data){
      Author.findOne({Email:data.Email},function(err,response){
        if(response){
          name=response.Name;
          courses=response.Courses;
          res.render(path2+'(16)MainAdmin.ejs',{
            adminName:name,
            courses:courses.length,
            title:title,
           })
        }
      });
    }else{
      res.redirect("/error");
    }
  }else{
    res.redirect("/error");
  }
});
app.post("/admin",function(req,res){

});
//******************************************************************* */
//Page Number 17
app.get("/addnewcourse",function(req,res){
  if(login &&  mainCokiees.role=="Admin"){
  res.render(path2+'(17)AddNewCourse.ejs');
  }else{
    res.redirect("/login");
  }
});
app.post("/addnewcourse",upload.fields([{
  name: 'coursePicture', maxCount: 1
}]),function(req,res){
const newAddedCourse=new Course({
  Name:req.body.coursename,
  Reasons:req.body.target,
  Time:req.body.estimated,
  Level:req.body.Clevel,
  Language:req.body.Clanguages,
  ImageUrl:"/uploads/"+req.files.coursePicture[0].filename,
  AuthorID:mainCokiees.person.id,
  AuthorName:mainCokiees.person.Name,
  ContentType:req.body.content
 });
 Course.collection.insert(newAddedCourse,function(error,reponse){
   if(response){
     var id=reponse.ops[0].id;
     res.app.set("newCourseId",id);
     //Now The Courses Added Succuessfuly Now we need to Add the Course Id In The Author Table
     Author.update({Email:mainCokiees.person.Email},
      {
        "$push":
        {
          Courses:id
        }
      }).then(data => {
        console.log("Success")
        res.redirect("/addcourseContent")
      })
   }
 })
});
//******************************************************************* */
//Page Number 18
var nene="";
app.get("/addcourseContent",function(req,res){
  if(login &&  mainCokiees.role=="Admin"){
  res.render(path2+'(18)AddCourseContent.ejs'      ,{
    text:loginText,
    routes:routers,
    res:nene
  });}else{
    res.redirect("/login")
  }
});
var sort=1;
app.post("/addcourseContent",upload.fields([{
  name: 'contentfile', maxCount: 1
}]) ,function(req,res){
 var gots= res.app.get("newCourseId");
 //there we will upload content 
 // for the new created course
 const newLectureAdded=new Lecture({
  Title:req.body.lecturename,
  Description:req.body.descr,
  ContentPath:req.files.contentfile[0].filename,
  Sort:sort,
  CourseID:gots,
  Type:req.body.lecturetype,
  Status:"unwatched"
 });
 Lecture.collection.insert(newLectureAdded,function(error,response){
   if(!error){
     console.log("Done")
     sort++;
     nene="Uploded Successfly";
     res.redirect("/addcourseContent")
   }else{
     res.redirect("/error")
   }
 })
});
//******************************************************************* */
//Page Number 19
app.get("/addQuestion",function(req,res){
  if(login &&  mainCokiees.role=="Admin"){
  res.render(path2+'(19)AddQestion.ejs'      ,{
    text:loginText,
    routes:routers
  });}else{
    res.redirect("/login")
  }
});
app.post("/addQuestion",function(req,res){
  var tepo=new Array(4);
  const initialRandom16 = Math.random();
  const multiplied16 = initialRandom16 *4 ;
  const answer16 = Math.floor(multiplied16);
  var index=0;
  for(let veto=0;veto<4;veto++){
    if(veto==answer16){
      tepo[veto]=req.body.correctAnswer
    }
  }
  for(let ve=0;ve<4;ve++){
    if(ve==answer16){
    }else{
      tepo[ve]=req.body.suggest[index];
      ++index;
    }
  }
  const newAddedQuestion=new Question({
    Level:req.body.levels,
    Text:req.body.questionText,
    CorrectAnswer:req.body.correctAnswer,
    Answers:tepo,
    Language:req.body.languages
   });
   Question.collection.insert(newAddedQuestion,function(error,suc){
     if(!error){
       res.redirect("/admin")
     }else{
       alert("Something Wrong");
     }
   })
});
//******************************************************************* */
//Page Number 20
app.get("/sendMessage",function(req,res){
  if(login &&  mainCokiees.role=="Admin"){
    Course.find({AuthorID:mainCokiees.person.id},function(error,courses){
      if(courses){
        for(let i=0;i<courses.length;i++){
          names[i]=courses[i].Name;
          cid[i]=courses[i].id;
        }
        res.render(path2+'(20)SendMessage.ejs',{
          text:loginText,
          routes:routers,
          coursesNames:names,
          cid:cid
        });
      }else{
        console.log(error)
      }
    })
 }
  else{
    res.redirect("/login")
  }
});
app.post("/sendMessage",function(req,res){
  var transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'ulearnNotifications@gmail.com',
      pass: '171717@u-learn'
    }
  });

if(req.body.reciver==="1111"){  
User.find({},function(error,users){
  if(users){
    for(let v=0;v<users.length;v++){
      var mailOptions = {
        to:users[v].Email,
        subject:req.body.content,
        text:req.body.descr
      };
      transporter.sendMail(mailOptions, function(error, info){
        if (error) {
          console.log(error);
          res.redirect("/error");
        }else {
          console.log('Email sent: ' + info.response);
          res.redirect("/")
        }
      });
    }
  }
})
}else{
 // { Courses: { "$in" : [req.body.reciver]} }
  User.find({Courses:req.body.reciver},function(error,users2){
    if(users2){
      for(let v=0;v<users2.length;v++){
        var mailOptions = {
          to:users2[v].Email,
          subject:req.body.content,
          text:req.body.descr
        };
        transporter.sendMail(mailOptions, function(error, info){
          if (error) {
          }else{
            console.log('Email sent: ' + info.response);
          }
        });
      }
    }
  }); 
}
});
//******************************************************************* */
//Page Number 21
app.get("/myCourseContent/:courseId",function(req,res){
  if(login &&  mainCokiees.role=="User"){
    Lecture.find({CourseID:req.params.courseId},function(error,lectures){
      if(lectures){
        return res.render(path2+'(21)MyCourseContent.ejs',{
          text:loginText,
          routes:routers,
          mmm:cre,
          nnn:roite,
          conte:lectures
        });
      }
    })
}else{
    res.redirect("/login")
  }
});
app.post("/myCourseContent",function(req,res){

});
//******************************************************************* */
//Page Number 22
app.get("/video/:lecId",function(req,res){
  if(login &&  mainCokiees.role=="User"){
    Lecture.find({ _id:req.params.lecId},function(error,video){
      if(video){
        return res.render(path2+'(22)VideoStream.ejs',{
          text:loginText,
          routes:routers,
          mmm:cre,
          nnn:roite,
          vid:video
        });
      }
    })
  }else{
    res.redirect("/login")
  }
});
app.post("/video",function(req,res){

});
//******************************************************************* */
// Page Number 23 
app.get("/error",function(req,res){
  res.render(path2+'(23)Error.ejs');
});
//********************************************************************** */
//Unseen Routes
app.get("/logout",function(req,res){
  mainCokiees.login=false;
  login=false;
  names=[];
  cid=[];
  res.redirect("/")
});
app.get("/userlogout",function(req,res){
  loginText="Login";
  routers="/login";
   cre="Create Account"
   roite="/signup"
  login=false;
  myroroCou=[];
  mainCokiees.login=true;
  res.redirect("/");
});
app.get("/end",function(req,res){
  sort=1;
  nene="";
res.redirect("/admin");
});
app.get("/addCourse/:selctid",function(req,res){
//get the selected course id and added it to user Course Array
//then redirect the user to MyCourses Page
User.update({Email:mainCokiees.person.Email},
  {
    "$push":
    {
      Courses:req.params.selctid
    }
  }).then(data => {
    console.log("Success")
    return res.redirect("/myCourses")
  })
})
//***************************************************************** */
// Add Author to data base
/*app.get("/addAuthor",function(req,res){
  const  obj=new Author({
    Email:"Munther@gmail.com",
    Password:"1725Mu21",
    Name:"Munther",
    Comments:0,
    Courses:[],
    Languages:0
   });
   Author.collection.insert(obj,function(err,done){
     if(!err){
       res.send("Saved")
     }
   })
})*/
//The Resipition of Our WebSite
app.listen("5522",function(){
console.log("Server Start Sucessfly ");
console.log("Welcome In Our Website ");
});