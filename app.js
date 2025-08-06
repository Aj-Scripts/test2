
const express= require('express');
const app = express();
port=3000;
const userRoute = require('./userroute');

app.use('/api', userRoute);



app.listen(port, () => {  console.log(`Server is running on port ${port}`);  });

