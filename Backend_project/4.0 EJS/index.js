import express from "express"

const port = 3000
const app = express()

app.get("/", (req, res) => {
    const today = new Date("May 18, 2024");
    const day = today.getDay();

    let type = "a weekday"
    let adv =  "it's time to work hard"
    
    if(day === 0 || day === 6){
        type = "the weekend"
        adv =  "it's time to have some fun"
    }
    
    res.render("index.ejs", {
        dayType:type, 
        advice: adv
    });
    console.log(day);
});


app.listen(port, () => {
    console.log(`Server running on port ${port}.`)
})