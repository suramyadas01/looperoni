import { supabase } from './supabase';
import { USER_TIER_LIMITS } from '../constants';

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

    async canSavePreset(userId, presetName, userTier = 'FREE') {
        // Count existing presets, excluding the one we might be overwriting
        const { count, error } = await supabase
            .from('user_presets')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId)
            .neq('name', presetName);  // Don't count if overwriting

        if (error) {
            console.error('Error checking preset limit:', error);
            return { canSave: false, error: 'Failed to check preset limit' };
        }

        const maxPresets = USER_TIER_LIMITS[userTier].MAX_PRESETS;

        // Check if this would be an overwrite (new preset with same name)
        const { data: existing } = await supabase
            .from('user_presets')
            .select('id')
            .eq('user_id', userId)
            .eq('name', presetName)
            .maybeSingle();

        const isOverwriting = !!existing;

        if (count >= maxPresets && !isOverwriting) {
            return {
                canSave: false,
                reason: 'limit_reached',
                currentCount: count,
                maxAllowed: maxPresets
            };
        }

        return { canSave: true, currentCount: count, maxAllowed: maxPresets };
    },

    async savePreset(userId, name, presetData, userTier = 'FREE') {
        // Validate against limit
        const validation = await this.canSavePreset(userId, name, userTier);
        if (!validation.canSave) {
            const error = new Error(
                validation.reason === 'limit_reached'
                    ? `You've reached the maximum of ${validation.maxAllowed} presets for ${USER_TIER_LIMITS[userTier].TIER_NAME} users`
                    : validation.error
            );
            error.code = validation.reason;
            error.metadata = { currentCount: validation.currentCount, maxAllowed: validation.maxAllowed };
            throw error;
        }

        // Continue with existing logic...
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
    },

    async deleteAllUserPresets(userId) {
        const { error } = await supabase
            .from('user_presets')
            .delete()
            .eq('user_id', userId);

        if (error) {
            console.error('Error deleting all user presets:', error);
            throw error;
        }
    }
};
