const asyncHaandler = require('express-async-handler');
const router = require('express').Router();
const {validateToken} = require("../errorhandler/web-token")
const { createNote, fetchNotes, updateNote, deleteNote}= require("../controllers/getnotes")

router.post("/notes",validateToken,  createNote)
router.get("/getNotes",validateToken,fetchNotes)
router.put("/updateNotes/:id",validateToken,updateNote)
router.delete("/deleteNotes/:id",validateToken,deleteNote  )
module.exports = router;