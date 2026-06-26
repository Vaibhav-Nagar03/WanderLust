const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/") 
  .get(  //Index Route
    wrapAsync(listingController.index)
  )
  .post(   //Create Route
    isLoggedIn, 
    validateListing, 
    upload.single('listing[image]'),
    wrapAsync(listingController.createListing)
  );

//New Route
router.get(
    "/new",  // ise upar likha bcz router logic usko id ki tarah treat na kare
    isLoggedIn, 
    listingController.renderNewForm
);

router
  .route("/:id")
  .get(  //Show Route
    wrapAsync(listingController.showListing)
  )
  .put(  //Update Route
    isLoggedIn, 
    isOwner, 
    upload.single('listing[image]'),
    validateListing, 
    wrapAsync(listingController.updateListing)
  )
  .delete( //Delete Route
    isLoggedIn, 
    isOwner, 
    wrapAsync(listingController.destroyListing)
  );

//Edit Route
router.get(
    "/:id/edit", 
    isLoggedIn, 
    isOwner, 
    wrapAsync(listingController.renderEditForm)
);

module.exports = router;