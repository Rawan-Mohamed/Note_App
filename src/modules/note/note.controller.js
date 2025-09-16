import Note from "../../../database/models/note.model.js";
import jwt from 'jsonwebtoken';

const addNote = async(req,res,next)=>{
    req.createdBy = req.user.id
    let note = await Note.insertMany(req.body)
    res.status(200).json({message:"success", note})
}

const getNotes = async(req, res, next)=>{
    let note = await Note.find({createdBy: req.user.userId})
    res.status(200).json({message:"success", note})
}

const updateNote = async(req, res, next)=>{
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );
        
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        
        res.status(200).json({ message: 'Note updated successfully', note });
    } catch (error) {
        next(error);
    }
}

const deleteNote = async(req, res, next)=>{
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);
        
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        
        res.status(200).json({ message: 'Note deleted successfully' });
    } catch (error) {
        next(error);
    }
}

const getNoteById = async(req, res, next)=>{
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        
        res.status(200).json({ message: 'Note retrieved successfully', note });
    } catch (error) {
        next(error);
    }
}

export { addNote, getNotes, updateNote, deleteNote, getNoteById }; 