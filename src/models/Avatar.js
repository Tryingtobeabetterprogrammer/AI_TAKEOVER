import mongoose from 'mongoose';

const avatarSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    prompt: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      default: 'dall-e-2',
    },
    size: {
      type: String,
      default: '256x256',
    },
    style: String,
    revisedPrompt: String,
  },
  {
    timestamps: true,
  }
);

const Avatar = mongoose.model('Avatar', avatarSchema);

export { Avatar };