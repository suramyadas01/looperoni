import { supabase } from './supabase';

export const presetService = {
    async fetchUserPresets(userId) {
        const { data, error } = await supabase
            .from('user_presets')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching presets:', error);
            throw error;
        }

        // Convert to the format used by the app
        const presets = {};
        data.forEach(preset => {
            presets[preset.name] = preset.preset_data;
            presets[preset.name]._id = preset.id; // Store ID for updates/deletes
        });

        return presets;
    },

    async savePreset(userId, name, presetData) {
        // Check if preset with this name already exists
        const { data: existing } = await supabase
            .from('user_presets')
            .select('id')
            .eq('user_id', userId)
            .eq('name', name)
            .single();

        if (existing) {
            // Update existing preset
            const { data, error } = await supabase
                .from('user_presets')
                .update({
                    preset_data: presetData,
                    updated_at: new Date().toISOString()
                })
                .eq('id', existing.id)
                .select()
                .single();

            if (error) {
                console.error('Error updating preset:', error);
                throw error;
            }
            return data;
        } else {
            // Insert new preset
            const { data, error } = await supabase
                .from('user_presets')
                .insert({
                    user_id: userId,
                    name: name,
                    preset_data: presetData
                })
                .select()
                .single();

            if (error) {
                console.error('Error saving preset:', error);
                throw error;
            }
            return data;
        }
    },

    async deletePreset(presetId) {
        const { error } = await supabase
            .from('user_presets')
            .delete()
            .eq('id', presetId);

        if (error) {
            console.error('Error deleting preset:', error);
            throw error;
        }
    },

    async getPresetCount(userId) {
        const { count, error } = await supabase
            .from('user_presets')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId);

        if (error) {
            console.error('Error counting presets:', error);
            return 0;
        }

        return count || 0;
    }
};
