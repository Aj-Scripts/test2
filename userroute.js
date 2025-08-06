const express= require('express');
const app = express();
const router = express.Router();
router.use(express.json());
dataset=[{ id:1 ,imagename:"dummy1.jpg",imageurl:"https://dummy1.jpg//1",imagedetails:"just an image"},
    {id:2,imagename:"dummy2.jpg",imageurl:"https://dummy1.jpg//2",imagedetails:"just a dummy image"},
{id:3,imagename:"dummy3.jpg",imageurl:"https://dummy1.jpg//3",imagedetails:"just an image for testing"}]

router.get('/',(req,res)=>{
    res.send(dataset);
})


router.post('/insert',(req,res)=>{
    console.log(req.body)
    dataset.push(req.body);
    res.send("Insert succesful");
});

router.put('/update/:id',(req,res)=>{
    const id= parseInt(req.params.id);
    const index = dataset.findIndex(item => item.id === id);
    if (index !== -1) {
        dataset[index] = req.body;
        res.send("Update successful");
    } else {
        res.status(404).send("Item not found");
    }
});

router.delete('/delete/:id',(req,res)=>{
    const id =parseInt( req.params.id);
    const index = dataset.findIndex(item => item.id === id);
    if (index !== -1) {
        dataset.splice(index, 1);
        res.send("Delete successful");
    } else {
        res.status(404).send("Item not found");
    }
}
)

module.exports = router;