-- Проверка на RLS политиките (изпълнява се в SQL Editor след schema.sql).
-- Симулира заявки като анонимен потребител.

begin;
set local role anon;

-- 1) Анонимен потребител може да чете наблюденията → очаква се успех
select count(*) as visible_rows from public.observations;

-- 2) Анонимен потребител НЕ може да добавя наблюдение → очаква се грешка
--    "permission denied for table observations" (анонимните нямат право на запис)
-- insert into public.observations (city, observed_on, condition, temperature)
--   values ('Тест', current_date, 'ясно', 10);

-- 3) Анонимен потребител НЕ може да чете съобщенията от формуляра →
--    очаква се грешка "permission denied for table contact_messages"
-- select count(*) from public.contact_messages;

rollback;
