"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createAI(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const name = formData.get("name") as string;
    const purpose = formData.get("purpose") as string;
    const behavior = formData.get("behavior") as string;
    const fileUrls = formData.getAll("fileUrls") as string[]; // Expecting JSON strings or direct URLs
    const fileNames = formData.getAll("fileNames") as string[];

    // Generate simple random API key
    const apiKey = `sk-ai-${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;

    // Insert AI Config
    const { data: aiConfig, error: aiError } = await supabase
        .from("ai_configs")
        .insert({
            user_id: user.id,
            ai_name: name,
            purpose: purpose,
            allowed_topics: behavior, // Mapping behavior to allowed_topics for now as per schema request
            api_key: apiKey,
        })
        .select()
        .single();

    if (aiError) {
        console.error("Error creating AI:", aiError);
        return { error: aiError.message };
    }

    // Insert Files if any
    if (fileUrls.length > 0) {
        const fileInserts = fileUrls.map((url, index) => ({
            ai_id: aiConfig.id,
            file_url: url,
            file_name: fileNames[index] || "Untitled",
        }));

        const { error: filesError } = await supabase
            .from("ai_files")
            .insert(fileInserts);

        if (filesError) {
            console.error("Error inserting files:", filesError);
            // Continue anyway as AI is created
        }
    }

    revalidatePath("/dashboard");
    return { success: true, aiId: aiConfig.id, apiKey: apiKey };
}

export async function getAIs() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from("ai_configs")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Error fetching AIs:", error);
        return [];
    }

    return data;
}

export async function deleteAI(aiId: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from("ai_configs")
        .delete()
        .eq("id", aiId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/dashboard");
    return { success: true };
}

export async function regenerateAPIKey(aiId: string) {
    const supabase = await createClient();
    const newKey = `sk-ai-${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;

    const { error } = await supabase
        .from("ai_configs")
        .update({ api_key: newKey })
        .eq("id", aiId);

    if (error) return { error: error.message };

    revalidatePath("/dashboard");
    return { success: true, apiKey: newKey };
}
