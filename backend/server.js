import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import Client from "pg";   
import cors from "cors"; 
import path from "path";
import multer from "multer";

const app = express();
const port = 4000;  
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
const __dirname = path.resolve();
app.use("/assets", express.static(path.join(__dirname, "assets")));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "assets/card-images"));
  },
  filename: function (req, file, cb) {
    // This keeps the original file extension
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });

const db = new Client.Pool({ 
    user:"postgres",
    host:"localhost",
    database:"Portfolio",
    password:"CDRF@Postgres25",
    port:5432,
 });

app.get("/api/data", async (req, res) => {  
    try {
        const response = await db.query("SELECT * FROM projects");
        console.log("Data fetched successfully:", response.rows);
        var data = response.rows;
    } catch (error) {
        console.error("Error fetching data:", error);   
        res.status(500).send("Error fetching data");
    }
    
    res.json(data);

});

app.get("/admin", (req, res) => {

res.sendFile(path.join(__dirname, "assets", "files", "upload.html"));
});

app.post('/submit', upload.single('image'), function (req, res, next) {
  var title = req.body.title;
  var description = req.body.description;
  var link = req.body.link;
  var imageName = req.file.filename;
  try{
    db.query("INSERT INTO projects (title,image_name,description,project_link) VALUES ($1,$2,$3,$4)",[title,imageName,description,link]);  
    res.send("Data Inserted Successfully"); 
  }
    catch(error){
        res.send("Error in Inserting data");
    }
})

app.listen(port, () => {  
console.log(`Server is running on http://localhost:${port}`);
});