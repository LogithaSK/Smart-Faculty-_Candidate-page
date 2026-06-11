import { supabase } from "./supabase";
import type { FormData, VacancyCategory, Department } from "../data/vacancies";

export async function signUpOrIn(email: string, password: string) {
  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (signUpError) {
    const { data: signInData, error: signInError } =
      await supabase.auth.signInWithPassword({ email, password });
    if (signInError) throw signInError;
    return signInData;
  }

  return signUpData;
}

export async function submitApplication(
  selection: { category: VacancyCategory; department: Department },
  form: FormData
) {
  const refId = `CIT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  const { data, error } = await supabase
    .from("applications")
    .insert({
      ref_id: refId,
      vacancy: {
        categoryId: selection.category.id,
        position: selection.category.title,
        department: selection.department.dept,
      },
      personal: form.personal,
      professional: form.professional,
      final_details: form.finalDetails,
    })
    .select("id, ref_id, status")
    .single();

  if (error) throw error;
  return {
    id: data.id,
    refId: data.ref_id,
    status: data.status,
    message: "Form has been submitted.",
  };
}

export async function getMyApplications() {
  const { data, error } = await supabase
    .from("applications")
    .select("ref_id, status, vacancy, created_at")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data.map((row) => ({
    refId: row.ref_id,
    status: row.status,
    vacancy: row.vacancy,
    createdAt: row.created_at,
  }));
}
