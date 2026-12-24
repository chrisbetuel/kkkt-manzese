# Backend work: leadership structure and removed features

The website (this repository) is done. This document lists what remains in `kkkt-backend`, which was not available when the frontend was changed (23 Dec 2026). Nothing here has been applied to the database or the admin.

Before starting, read the `leaders` migration and model, the admin resource for leaders, and the controller behind `GET /api/content`. Column names below are proposals: keep the existing ones where they already do the job.

## 1. API contract the website expects

`GET /api/content` already returns `leadership.clergy` and `leadership.council`. Keep both keys and add `committees`:

```json
{
  "leadership": {
    "clergy":     [{ "name": "", "role": "", "bio": "", "phone": null, "email": null, "photo": null }],
    "council":    [{ "name": "", "role": "", "bio": "", "phone": null, "email": null, "photo": null }],
    "committees": [{ "name": "", "chairperson": "", "description": null, "photo": null }]
  }
}
```

- `clergy` is **Ofisi Kuu** and `council` is **Baraza la Wazee**. `bio` is shown as the person's responsibilities.
- All lists must be in the display order set in the admin.
- `committees` feeds **Kamati Tendaji**. While it is missing or empty, the website shows a short note that the names will be added. The three groups (Ofisi Kuu, Baraza la Wazee, Kamati Tendaji) are separate and equal in the display.
- `/content` is cached for 60 seconds. Clear that cache when a leader or committee is saved.

## 2. Database

One additive migration:

- New table `committees`: `name` (unique), `description` (nullable), `chairperson_name` (nullable), `chairperson_photo` (nullable), `sort_order`, `is_active`, timestamps.
- `leaders`: add a display-order column only if there is none.

## 3. Data to correct

Update existing rows instead of adding new ones, so photos are kept and no one appears twice.

| Structure | Position | Name | Current live value |
|---|---|---|---|
| Ofisi Kuu | Mchungaji | Rose Mbauka | "Rose Machui", Mchungaji Kiongozi |
| Ofisi Kuu | Mwinjilisti | Neema Chally | "NEEMA", Mwinjilist |
| Ofisi Kuu | Parish Worker | Felista Kambi | "-------", Parishueka |
| Ofisi Kuu | Mhasibu | Lupiana Mwalongo | none |
| Baraza la Wazee | Katibu wa Usharika | Judith Jackson | "JUDITH" |
| Baraza la Wazee | Katibu Msaidizi | Catherine Shekiputa | none |
| Baraza la Wazee | Mwenyekiti wa Fedha | Felista Mramba | none |
| Baraza la Wazee | Mtunza Hazina | Filbert Towo | "[JAZA jina]", Mweka Hazina |

Felista Kambi's responsibility: Mlezi wa Watoto na Wanawake. Remove the remaining `[JAZA jina]` council rows.

Also in the live data:

- Settings, `pastorWelcome.name`: Rose Mbauka.
- Settings, `involveOptions`: remove "Shiriki Ushuhuda", "Pakia Hubiri" and "Jiandikishe kwa Ubatizo".
- Settings, `sacraments`: Ubatizo Mtakatifu and Sakramenti ya Meza ya Bwana only.
- Settings, `baptismChecklist`: no longer used by the website; the setting can be removed.
- Service times: "Katekesi / Shule ya Jumapili" becomes "Shule ya Jumapili"; the midweek time "18:30am" becomes "Saa 12:00 jioni – 1:30 usiku".
- Event "masifa ya jioni" is the same service as "Ibada ya Katikati ya Wiki": rename it to that, with the time "Saa 12:00 jioni – 1:30 usiku", date "Kila siku", tag "Ibada" and description "Maombi na Neno".
- Ministry "Kwaya Kuu", schedule: "Mazoezi: Jumatatu, Jumatano na Ijumaa · Saa 10:00 jioni".
- Ministry "Umoja wa Wanawake", schedule: "Mazoezi: Jumanne, Alhamisi na Jumamosi".
- Ministry "Umoja wa Vijana", schedule: "Mazoezi ya kwaya: Jumatatu, Alhamisi na Jumamosi · Saa 1:30 usiku".
- Ministry names: remove the abbreviations "(UWAKKKT)" and "(UKVKKKT)".
- Ministry "Uinjilisti", schedule: "Jumanne, Ijumaa na Jumamosi · Saa 1:30 usiku".
- Ministries "Diakonia" and "Umoja wa Wanaume": deactivate them and hide them from the site. Do not delete them, because member records may refer to them.
- Jumuiya (Admin → Jumuiya, currently empty): add Kanisani, Kagera, Kanani, Midizini, Sayuni, Bethlehemu, Amani kwa Mtogole, Tandale Sokoni, Manzese Kati, Ukombozi, Nazareti. The website shows this list until the first one is saved in the admin, then only the admin's list, so add all 11 together.
- Announcement "Kikao cha Halmashauri ya Usharika" becomes "Kikao cha Baraza la Wazee".

## 4. Admin dashboard

- Leaders: label the two groups "Ofisi Kuu" and "Baraza la Wazee". Name, position, responsibilities, photo and order must be editable.
- Committees ("Kamati Tendaji"): add, edit, remove, reorder, and set the chairperson and photo.
- Use the existing role permissions and audit log.
- Remove the testimonies screen (`/admin/testimonies`) and any sermon-upload submissions screen or filter.

## 5. Routes to remove

- `sermon_upload` and `baptism` from the accepted types of `POST /api/submissions`.
- `ushuhuda` from `/ofisi/faili/{…}`.
- `/ushuhuda`, `/mahubiri/pakia` and `/ubatizo` from the sitemap and the server-side page titles, if present.

**Decision needed before deleting data:** the `testimonies` table and old `sermon_upload` and `baptism` submissions hold people's real messages. Removing the screens and routes does not require deleting them. Back up and get the church's approval before dropping anything.

## 6. When the data is correct

`src/lib/corrections.js` replaces the outdated values above until the database is fixed. After that, delete the file and its uses in `src/content.jsx` and `src/pages/News.jsx`.

## 7. Tests

- `/api/content` returns the three lists in the saved order, and changes appear after saving.
- Committee add, edit, reorder and remove, for a user with permission and one without.
- `POST /api/submissions` rejects `sermon_upload` and `baptism`; all other types still work.
- Existing registration, membership and attendance tests still pass.
