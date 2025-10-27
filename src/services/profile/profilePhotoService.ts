import { supabase } from '../../lib/supabase';
import { processImage } from '../../utils/images';

export class ProfilePhotoService {
  static async uploadProfilePhoto(userId: string, file: File): Promise<string> {
    try {
      // Process and optimize the image
      const processedImage = await processImage(file);
      
      // Generate a unique filename
      const filename = `${userId}/${Date.now()}.jpg`;
      
      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filename, file);

      if (uploadError) throw uploadError;

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filename);

      // Update profile with new avatar URL
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId);

      if (updateError) throw updateError;

      return publicUrl;
    } catch (error) {
      console.error('Profile photo upload error:', error);
      throw error instanceof Error ? error : new Error('Failed to upload profile photo');
    }
  }

  static async deleteProfilePhoto(userId: string, filename: string): Promise<void> {
    try {
      // Delete from storage
      const { error: deleteError } = await supabase.storage
        .from('avatars')
        .remove([filename]);

      if (deleteError) throw deleteError;

      // Clear avatar URL from profile
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: null })
        .eq('id', userId);

      if (updateError) throw updateError;
    } catch (error) {
      console.error('Profile photo deletion error:', error);
      throw error instanceof Error ? error : new Error('Failed to delete profile photo');
    }
  }
}