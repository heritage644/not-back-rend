const asyncHandler = require('express-async-handler');
const note = require('../config/models/model-note');
const jwt = require("jsonwebtoken")
const env = require("dotenv").config()


//@desc create note
//@routes POST /api/users/register
//@access public

const createNote = asyncHandler( async (req, res) => {
const {title,content } = req.body
if(!title || !content) {
    res.status(401)
    
    throw new Error("invalid FIelds")

};
const notes = await note.create({
      userId: req.user.user.id,
       title,
       content,
      
       })
       res.status(200).json({
        notes,
        message: "note created"
       })
      
});

const fetchNotes = asyncHandler( async (req, res) => {
    const notes = await note.find({userId: req.user.user.id})
    res.status(200).json({
        notes,
        message: `note fetched by ${req.user.user.email}`,
        
    })
 console.log(req.user.user.id, notes)
})

const updateNote = asyncHandler( async (req, res) => {
   const updateSingleNote = await note.findById(req.params.id)
    if(!updateSingleNote ) {
        res.status(401)
        throw new Error("UNAUTHORIZED")
    };
  const updatednote = await note.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    )
    res.status(200).json({
         id: req.user.id,
        updatednote,
        message: "note updated"
    })

})

const deleteNote = asyncHandler( async (req, res) => {      
    const deleteSingleNote = await note.findById(req.params.id)
    if(!deleteSingleNote) {
        res.status(401)
        throw new Error("UNAUTHORIZED")
    };
    await note.findByIdAndDelete(req.params.id)
    res.status(200).json({
        id: req.user.id,
        deleteSingleNote,
        message: "note deleted"
    })
})
module.exports = {
    createNote, fetchNotes, updateNote, deleteNote

}