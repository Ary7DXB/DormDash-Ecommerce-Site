const express = require('express');
const router = express.Router();
authController = require('../controllers/auth');

router.get("/",(req,res) => {
    res.render("Homepage")
});

router.get("/OurMission",(req,res) => {
    res.render("OurMission")
});

router.get("/ContactUs",(req,res) => {
    res.render("ContactUs")
});

router.get("/ProductHome",(req,res) => {
    res.render("ProductHome")
});

router.get("/Login",(req,res) => {
    res.render("Login")
});

router.get("/product-details",(req,res) => {
    res.render("product-details")
});

router.get("/ProductHome",(req,res) => {
    res.render("ProductHome")
});

router.get("/Cart",(req,res) => {
    res.render("Cart")
});

router.get("/Account",(req,res) => {
    res.render("Account")
})

router.get("/Registration",(req,res) => {
    res.render("Registration")
});

router.get("/Checkout",(req,res) => {
    res.render("Checkout")
})

module.exports = router;
