const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const{isLoggedIn , isOwner ,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


//index && create listing
router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync(listingController.createListing))

//render new form
router.get("/New" ,isLoggedIn , listingController.renderNewForm )

//show route && //update listing && //Delete listing
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
.delete(isLoggedIn ,isOwner, wrapAsync(listingController.destroyListing))

//render new form
router.get("/:id/Edit" ,isLoggedIn, isOwner ,wrapAsync(listingController.renderEditForm))

module.exports = router ;