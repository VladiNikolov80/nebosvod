// CRUD операции върху таблица public.observations чрез Supabase Data API.
import { requireSupabase } from './supabase.js';
import { throwTranslated } from './errors.js';

export const CONDITIONS = ['ясно', 'облачно', 'дъжд', 'сняг', 'мъгла', 'буря'];
const COLUMNS = 'id, user_id, city, observed_on, condition, temperature, note, created_at';

/** Проверка на данните преди запис. Връща обект с грешки по полета. */
export function validateObservation(values) {
  const errors = {};
  const city = values.city.trim();
  if (city.length < 2 || city.length > 80) errors.city = 'Въведете населено място (от 2 до 80 знака).';
  if (!values.observed_on) {
    errors.observed_on = 'Изберете дата.';
  } else if (values.observed_on > new Date().toISOString().slice(0, 10)) {
    errors.observed_on = 'Датата не може да бъде в бъдещето.';
  }
  if (!CONDITIONS.includes(values.condition)) errors.condition = 'Изберете състояние на времето.';
  const t = Number(values.temperature);
  if (values.temperature === '' || Number.isNaN(t) || t < -60 || t > 60) {
    errors.temperature = 'Температурата трябва да е число между −60 и 60 °C.';
  }
  if (values.note.length > 500) errors.note = 'Бележката може да е най-много 500 знака.';
  return errors;
}

function toRow(values) {
  return {
    city: values.city.trim(),
    observed_on: values.observed_on,
    condition: values.condition,
    temperature: Number(values.temperature),
    note: values.note.trim() || null,
  };
}

export async function listObservations() {
  const { data, error } = await requireSupabase()
    .from('observations')
    .select(COLUMNS)
    .order('observed_on', { ascending: false });
  if (error) throwTranslated(error);
  return data;
}

export async function getObservation(id) {
  const { data, error } = await requireSupabase().from('observations').select(COLUMNS).eq('id', id).maybeSingle();
  if (error) throwTranslated(error);
  return data;
}

export async function createObservation(values) {
  const { data, error } = await requireSupabase().from('observations').insert(toRow(values)).select(COLUMNS).single();
  if (error) throwTranslated(error);
  return data;
}

export async function updateObservation(id, values) {
  const { data, error } = await requireSupabase()
    .from('observations')
    .update(toRow(values))
    .eq('id', id)
    .select(COLUMNS)
    .single();
  if (error) throwTranslated(error);
  return data;
}

export async function deleteObservation(id) {
  const { error } = await requireSupabase().from('observations').delete().eq('id', id);
  if (error) throwTranslated(error);
}
