import llmService from '../services/llmServices.js';
import { Avatar } from '../models/Avatar.js';
import ErrorResponse from '../utils/errorResponse.js';
import axios from 'axios';

// @desc    Generate avatar with AI
// @route   POST /api/v1/avatar/generate
// @access  Private
export const generateAvatar = async (req, res, next) => {
  try {
    const { prompt, style, size = '1024x1024', model } = req.body;
    const userId = req.user.id;

    // Generate image using LLM service
    const images = await llmService.generateImage(
      `Create a professional avatar with these characteristics: ${prompt}. Style: ${style || 'digital art'}`,
      { 
        size,
        model: model || undefined
      }
    );

    // Save to database
    const avatar = await Avatar.create({
      user: userId,
      prompt,
      imageUrl: images[0].url,
      revisedPrompt: images[0].revisedPrompt,
      style,
      size,
      model: model || llmService.provider.models[0] // Default to first model if not specified
    });

    res.status(201).json({
      success: true,
      data: avatar
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all generated avatars for the logged-in user
// @route   GET /api/v1/avatar
// @access  Private
export const getGeneratedAvatars = async (req, res, next) => {
  try {
    const avatars = await Avatar.find({ user: req.user.id }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: avatars.length,
      data: avatars
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Download avatar
// @route   GET /api/v1/avatar/download/:id
// @access  Private
export const downloadAvatar = async (req, res, next) => {
  try {
    const avatar = await Avatar.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!avatar) {
      return next(new ErrorResponse('Avatar not found', 404));
    }

    // Get the image data
    const response = await axios({
      method: 'GET',
      url: avatar.imageUrl,
      responseType: 'stream'
    });

    // Set headers for file download
    res.setHeader('Content-Type', response.headers['content-type']);
    res.setHeader('Content-Disposition', `attachment; filename=avatar-${avatar._id}.png`);
    
    // Stream the image data to the response
    response.data.pipe(res);
  } catch (err) {
    next(err);
  }
};

// ... rest of the controller remains the same