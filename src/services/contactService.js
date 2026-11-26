// Изпращане на съобщения от формуляра за контакт към таблица public.contact_messages.
import { requireSupabase } from './supabase.js';
import { throwTranslated } from './errors.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Въведете име (поне 2 знака).';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Въведете валиден имейл адрес.';
  if (!values.topic) errors.topic = 'Изберете тема на запитването.';
  const len = values.message.trim().length;
  if (len < 10 || len > 2000) errors.message = 'Съобщението трябва да е между 10 и 2000 знака.';
  if (!values.consent) errors.consent = 'Необходимо е съгласие за обработка на данните.';
  return errors;
}

export async function sendContactMessage(values) {
  // Политиката RLS позволява само вмъкване; затова не се чете върнатият ред.
  const { error } = await requireSupabase().from('contact_messages').insert({
    name: values.name.trim(),
    email: values.email.trim(),
    topic: values.topic,
    message: values.message.trim(),
  });
  if (error) throwTranslated(error);
}
