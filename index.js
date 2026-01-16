const express=require('express')

const app=express()

const mongoose=require('mongoose')

const Contact=require('./models/contacts_models')

const PORT=3000

mongoose.connect('mongodb://127.0.0.1:27017/contacts-crud') // eta mongoose er songe mongoDb connect korche 
.then(()=>
{
    console.log("Database Connected")
})
.catch(()=>
{
   console.log("Database is not Connected")

})

app.listen(PORT,()=>
{
    console.log(`Server is connected to ${PORT}`);
    
})

app.set('view engine','ejs') // eta midlleware na ,eta na likhle res.render() kaj korbe na 

/* middleware sudhu req er jonno kaj kore response er jonno na  */

// middleware
app.use(express.urlencoded({extended:false})) // mainly jokhon form e data patachhiseta post method e first jachhe, so sekhane req.ody kore data nite gele ei middleware er dorkar

app.use(express.static('public'))

// Routes

app.get('/',async(req,res)=>
{
const contacts= await Contact.find() // Contact.find() kore mongodb te search korbe, ebar supose mongodb te ami akta field "DOB" create korlam kintu mongoose e er schema te "DOB" define kora nei so jotoi mongodb te define kora thakuk na kno ami jodi "DOB" ejs file e ba jekono jaygay access korte chai access nebe na 

res.render('home',{contacts})


})

app.get('/show-contact/:id',async(req,res)=>
{
    const contacts=await Contact.findOne({id: req.params.id})
   
     res.render('show-contact',{ contacts})
    

})

app.post('/add-contact',async(req,res)=>
{
  const lastContact= await Contact.findOne().sort({id:-1})  // ekhane sort ar findOne() korlam karon eta id er bichare puro database ke descending order e sort korbe, then highest id wala databse er record ke  take find korbe , suppose jodi kono data na thake at first tahole 'lastContact=null' return korbe

  const newId=lastContact?lastContact.id+1:1 // ebar jodi null hoy ,tahole first je data insert hochhe tar id ke 1 kore debe ,ar jodi age theke data thake tahole highest je id pabo tar songe +1 hote thakbe , supose highest id=4 table e ahe tahole pore je data data add hobe tar id automatically 4+1 5 kore debe  

  const addContact=await Contact.insertOne
  ({
     id:newId,
     first_name:req.body.first_name,
      last_name:req.body.last_name,
      email:req.body.email,
      phone:req.body.phone,
      address:req.body.address
  })
  
  res.redirect('/') // eta redirect kore homepage e diye debe
})
app.get('/add-contact',(req,res)=>
{
     res.render('add-contact')
})
app.post('/update-contact/:id',async(req,res)=>
{
       const findById=await Contact.findOne({id: req.params.id})  // ekhane id pabona jotokhon na update-contact page theke id pathano hobe tai seta full details app.get('/update-contact') e bolechi + update-contact.ejs eo bola hoyeche

       const updateInformation=await Contact.updateOne(
        
            {
                id:findById.id
            },
            {
                first_name:req.body.first_name,
                last_name:req.body.last_name,
                email:req.body.email,
                phone:req.body.phone,
                address:req.body.address
            }
        
       )

      res.redirect('/')
})
app.get('/update-contact/:id',async(req,res)=>
{
       const findById=await Contact.findOne({id: req.params.id})
       res.render('update-contact',{findById})  // ekhane kno findById korlam karon update-contact page jokhon ami home page theke khulbo tokhon thik ache, kintu update-contact page giye :id ta nite hole mane app.post() e id pete hole sei update-contact page theke pathate hobe na hole hobe na , tai find by id pathiye updte-contact page e abar sei id pathabo jate post e giye id pete pari
})

app.get('/delete-contact/:Id',async(req,res)=>
{
        const deleteByid=await Contact.deleteOne({id:req.params.Id})

        const contacts=await Contact.find()

        let Id=1;

        for(let i=0;i<contacts.length;i++)  // eita jokhon ami data delete korchi tokhon sekhane 1 2 3 4 so supose 2 delet korlam so eta automatically porer guloke 1 2 3 kore debe eta na korle 1 3 4 hoto
        {
            const updateInformation=await Contact.updateOne(
        
            {
                id:contacts[i].id
            },
            {
                id:Id
            }
        
       )
          Id++;
        }
    
        res.redirect('/')
})
