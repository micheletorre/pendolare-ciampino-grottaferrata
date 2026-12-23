// Orari ufficiali Cotral estratti dal feed GTFS (scolastico + ridotto non scolastico 2026-12-21)
export interface CotralScheduledTrip {
  dep: string;
  arr: string;
  origin: string;
  dest: string;
  feriale: boolean;
  sabato: boolean;
  festivo: boolean;
  ridotto: boolean;
}

export const COTRAL_SCHEDULES: Record<
  | 'frascati_grottaferrata'
  | 'grottaferrata_frascati'
  | 'anagnina_grottaferrata'
  | 'grottaferrata_anagnina'
  | 'grottaferrata_marino'
  | 'grottaferrata_albano',
  CotralScheduledTrip[]
> = {
  "frascati_grottaferrata": [
    {
      "dep": "05:15",
      "arr": "05:24",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "POMEZIA | Via del Mare Via Cavour",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:15",
      "arr": "05:27",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "POMEZIA | Via del Mare Via Cavour",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "05:50",
      "arr": "05:59",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "POMEZIA | Via del Mare Via Cavour",
      "feriale": true,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:50",
      "arr": "06:02",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "05:55",
      "arr": "06:07",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "06:27",
      "arr": "06:36",
      "origin": "MONTE COMPATRI | Stazione Metro C",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:36",
      "arr": "06:43",
      "origin": "MONTE COMPATRI | Stazione Metro C",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:50",
      "arr": "06:59",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:55",
      "arr": "07:04",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:06",
      "arr": "07:15",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "ARICCIA | Palasport",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:20",
      "arr": "07:32",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:20",
      "arr": "07:32",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "CIAMPINO | Liceo Volterra",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:25",
      "arr": "07:37",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "CIAMPINO | Liceo Volterra",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:35",
      "arr": "07:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:35",
      "arr": "07:45",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:40",
      "arr": "07:52",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:05",
      "arr": "08:17",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:10",
      "arr": "08:22",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:10",
      "arr": "08:22",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:15",
      "arr": "08:29",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:24",
      "arr": "08:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:25",
      "arr": "08:34",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:35",
      "arr": "08:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:40",
      "arr": "08:52",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:45",
      "arr": "08:57",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "09:10",
      "arr": "09:22",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:30",
      "arr": "09:42",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:35",
      "arr": "09:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "09:45",
      "arr": "09:54",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:50",
      "arr": "10:00",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:00",
      "arr": "10:09",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:15",
      "arr": "10:25",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:40",
      "arr": "10:50",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:45",
      "arr": "10:57",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "10:45",
      "arr": "10:54",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:45",
      "arr": "10:57",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:05",
      "arr": "11:15",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:05",
      "arr": "11:14",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:25",
      "arr": "11:35",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:35",
      "arr": "11:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:50",
      "arr": "12:00",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:02",
      "arr": "12:12",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:27",
      "arr": "12:37",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:35",
      "arr": "12:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "12:40",
      "arr": "12:50",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:55",
      "arr": "13:04",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:25",
      "arr": "13:35",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ROCCA DI PAPA | Via Frascati Via Gelsomini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:45",
      "arr": "13:55",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:45",
      "arr": "13:57",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:15",
      "arr": "14:25",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "TORVAIANICA | Piazza Italia",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:15",
      "arr": "14:25",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ARICCIA | Palasport",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:25",
      "arr": "14:34",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:30",
      "arr": "14:40",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:35",
      "arr": "14:45",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:35",
      "arr": "14:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:50",
      "arr": "14:59",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:55",
      "arr": "15:05",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:00",
      "arr": "15:10",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:30",
      "arr": "15:40",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:35",
      "arr": "15:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "15:40",
      "arr": "15:49",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:45",
      "arr": "15:55",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:55",
      "arr": "16:05",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:35",
      "arr": "16:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "16:35",
      "arr": "16:49",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:40",
      "arr": "16:52",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:42",
      "arr": "16:52",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:53",
      "arr": "17:05",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:58",
      "arr": "17:10",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:59",
      "arr": "17:09",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:00",
      "arr": "17:12",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:05",
      "arr": "17:15",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:35",
      "arr": "17:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:45",
      "arr": "17:57",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "17:50",
      "arr": "18:02",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:55",
      "arr": "18:09",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:25",
      "arr": "18:39",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:25",
      "arr": "18:33",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:35",
      "arr": "18:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "18:40",
      "arr": "18:50",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:55",
      "arr": "19:08",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:00",
      "arr": "19:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:10",
      "arr": "19:24",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:20",
      "arr": "19:32",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:20",
      "arr": "19:30",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:20",
      "arr": "19:32",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:25",
      "arr": "19:39",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:26",
      "arr": "19:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:35",
      "arr": "19:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:40",
      "arr": "19:51",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:55",
      "arr": "20:04",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:00",
      "arr": "21:12",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "21:02",
      "arr": "21:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:10",
      "arr": "21:20",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:15",
      "arr": "21:27",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    }
  ],
  "grottaferrata_frascati": [
    {
      "dep": "07:05",
      "arr": "07:29",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:06",
      "arr": "07:16",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:07",
      "arr": "07:17",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:07",
      "arr": "07:20",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:08",
      "arr": "07:18",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:23",
      "arr": "07:34",
      "origin": "POMEZIA | Ist. d'Arte",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:29",
      "arr": "07:40",
      "origin": "NEMI | Piazza Roma",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:45",
      "arr": "07:56",
      "origin": "POMEZIA | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:47",
      "arr": "08:00",
      "origin": "POMEZIA | Ist. d'Arte",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:51",
      "arr": "08:25",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:54",
      "arr": "08:05",
      "origin": "VELLETRI | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:54",
      "arr": "08:05",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:57",
      "arr": "08:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "08:03",
      "arr": "08:15",
      "origin": "POMEZIA | Ist. d'Arte",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:52",
      "arr": "09:02",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:57",
      "arr": "09:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "08:57",
      "arr": "09:10",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:59",
      "arr": "09:25",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:07",
      "arr": "09:20",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:08",
      "arr": "09:20",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:13",
      "arr": "09:23",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:19",
      "arr": "09:29",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:43",
      "arr": "10:00",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "09:50",
      "arr": "10:00",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:54",
      "arr": "10:15",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:12",
      "arr": "10:30",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "10:32",
      "arr": "10:45",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "10:43",
      "arr": "11:05",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:45",
      "arr": "10:54",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:57",
      "arr": "11:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:02",
      "arr": "11:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:24",
      "arr": "11:34",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:49",
      "arr": "12:05",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:57",
      "arr": "12:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "12:28",
      "arr": "12:38",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:44",
      "arr": "12:55",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:57",
      "arr": "13:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "13:11",
      "arr": "13:22",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:13",
      "arr": "13:24",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:17",
      "arr": "13:39",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:31",
      "arr": "13:42",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:38",
      "arr": "13:49",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:52",
      "arr": "14:10",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:05",
      "arr": "14:23",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:06",
      "arr": "14:16",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:22",
      "arr": "14:35",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:26",
      "arr": "14:36",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:39",
      "arr": "14:49",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:52",
      "arr": "15:02",
      "origin": "ARICCIA | Liceo Joyce",
      "dest": "ROCCA PRIORA | Largo Pallotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:53",
      "arr": "15:03",
      "origin": "VELLETRI | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:57",
      "arr": "15:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "15:20",
      "arr": "15:30",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:21",
      "arr": "15:40",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:23",
      "arr": "15:33",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:37",
      "arr": "15:50",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "15:46",
      "arr": "15:56",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:57",
      "arr": "16:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:12",
      "arr": "16:30",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:17",
      "arr": "16:43",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:32",
      "arr": "16:50",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:37",
      "arr": "16:50",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:38",
      "arr": "16:50",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:42",
      "arr": "17:00",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:42",
      "arr": "16:54",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:44",
      "arr": "16:56",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:57",
      "arr": "17:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "17:02",
      "arr": "17:30",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:33",
      "arr": "17:44",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:37",
      "arr": "17:50",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:37",
      "arr": "17:55",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:47",
      "arr": "18:05",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "17:57",
      "arr": "18:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:04",
      "arr": "18:15",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:22",
      "arr": "18:50",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:37",
      "arr": "18:48",
      "origin": "TORVAIANICA | viale Danimarca",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:38",
      "arr": "19:05",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:42",
      "arr": "18:53",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:57",
      "arr": "19:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:07",
      "arr": "19:18",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:12",
      "arr": "19:30",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:26",
      "arr": "19:55",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:37",
      "arr": "19:47",
      "origin": "VELLETRI | Stazione FS",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:57",
      "arr": "20:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "20:44",
      "arr": "20:55",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "20:57",
      "arr": "21:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "21:02",
      "arr": "21:15",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "21:27",
      "arr": "21:36",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "22:02",
      "arr": "22:20",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "22:07",
      "arr": "22:16",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "22:12",
      "arr": "22:30",
      "origin": "ALBANO | Piazza Mazzini",
      "dest": "FRASCATI | Piazza Marconi",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    }
  ],
  "anagnina_grottaferrata": [
    {
      "dep": "05:20",
      "arr": "05:47",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:45",
      "arr": "06:02",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:45",
      "arr": "06:13",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:00",
      "arr": "06:24",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "SEGNI | Viale Ungheria Via Montelanico",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:15",
      "arr": "06:33",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:15",
      "arr": "06:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:20",
      "arr": "06:44",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:30",
      "arr": "06:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:30",
      "arr": "06:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:35",
      "arr": "07:01",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Via Latina (ITIS)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:45",
      "arr": "07:10",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:00",
      "arr": "07:25",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:00",
      "arr": "07:25",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:05",
      "arr": "07:33",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "07:20",
      "arr": "07:42",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:25",
      "arr": "07:50",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:40",
      "arr": "08:10",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:40",
      "arr": "08:02",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:40",
      "arr": "08:08",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:50",
      "arr": "08:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:50",
      "arr": "08:29",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:55",
      "arr": "08:17",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:05",
      "arr": "08:27",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:05",
      "arr": "08:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:05",
      "arr": "08:27",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:05",
      "arr": "08:35",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:15",
      "arr": "08:45",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:30",
      "arr": "08:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "08:40",
      "arr": "09:02",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:40",
      "arr": "09:08",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:45",
      "arr": "09:13",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:00",
      "arr": "09:29",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:00",
      "arr": "09:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "09:30",
      "arr": "09:59",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:40",
      "arr": "10:02",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:40",
      "arr": "10:08",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:50",
      "arr": "10:18",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:00",
      "arr": "10:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "10:30",
      "arr": "11:01",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:40",
      "arr": "11:01",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:40",
      "arr": "11:08",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "10:50",
      "arr": "11:11",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:00",
      "arr": "11:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:15",
      "arr": "11:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:15",
      "arr": "11:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:30",
      "arr": "11:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "11:30",
      "arr": "11:59",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:30",
      "arr": "11:50",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:30",
      "arr": "11:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:35",
      "arr": "12:12",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:50",
      "arr": "12:18",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:55",
      "arr": "12:16",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:00",
      "arr": "12:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "12:00",
      "arr": "12:37",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:25",
      "arr": "12:53",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:25",
      "arr": "12:46",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:30",
      "arr": "12:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:00",
      "arr": "13:21",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:00",
      "arr": "13:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:00",
      "arr": "13:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:10",
      "arr": "13:37",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:10",
      "arr": "13:37",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA PRIORA | Largo Pallotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:15",
      "arr": "13:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:20",
      "arr": "13:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "13:20",
      "arr": "13:47",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:20",
      "arr": "13:41",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:20",
      "arr": "13:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:20",
      "arr": "13:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:25",
      "arr": "13:52",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:30",
      "arr": "13:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:45",
      "arr": "14:12",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:45",
      "arr": "14:06",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:00",
      "arr": "14:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:05",
      "arr": "14:32",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA PRIORA | Largo Pallotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:10",
      "arr": "14:37",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:10",
      "arr": "14:31",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:20",
      "arr": "14:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:20",
      "arr": "14:39",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:20",
      "arr": "14:47",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:35",
      "arr": "15:10",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:40",
      "arr": "15:07",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:40",
      "arr": "15:01",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:40",
      "arr": "15:08",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "15:10",
      "arr": "15:32",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:10",
      "arr": "15:38",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "15:25",
      "arr": "15:59",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:50",
      "arr": "16:07",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:50",
      "arr": "16:18",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:00",
      "arr": "16:31",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:05",
      "arr": "16:33",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:10",
      "arr": "16:38",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "16:10",
      "arr": "16:49",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:15",
      "arr": "16:52",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:15",
      "arr": "16:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:25",
      "arr": "17:05",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:30",
      "arr": "17:10",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:30",
      "arr": "17:01",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:30",
      "arr": "16:54",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:30",
      "arr": "17:09",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:30",
      "arr": "17:01",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA PRIORA | Largo Pallotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:30",
      "arr": "16:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:45",
      "arr": "17:16",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:45",
      "arr": "17:20",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:50",
      "arr": "17:18",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:00",
      "arr": "17:25",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:00",
      "arr": "17:24",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA PRIORA | Largo Pallotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:10",
      "arr": "17:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:10",
      "arr": "17:29",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:10",
      "arr": "17:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:10",
      "arr": "17:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Largo Oberdan",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:30",
      "arr": "17:54",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:30",
      "arr": "17:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "17:30",
      "arr": "18:03",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:30",
      "arr": "17:55",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:30",
      "arr": "17:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:50",
      "arr": "18:23",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:50",
      "arr": "18:18",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:55",
      "arr": "18:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "COLLEFERRO | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:10",
      "arr": "18:42",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:10",
      "arr": "18:35",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:10",
      "arr": "18:38",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:15",
      "arr": "18:40",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:20",
      "arr": "18:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "18:30",
      "arr": "19:03",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:40",
      "arr": "19:05",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:45",
      "arr": "19:24",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:50",
      "arr": "19:23",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:00",
      "arr": "19:36",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:00",
      "arr": "19:39",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:10",
      "arr": "19:38",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:20",
      "arr": "19:53",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:20",
      "arr": "19:52",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:30",
      "arr": "19:54",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:30",
      "arr": "19:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Campi di Annibale",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:40",
      "arr": "20:08",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "19:55",
      "arr": "20:23",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "20:00",
      "arr": "20:31",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "20:00",
      "arr": "20:23",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "20:00",
      "arr": "20:28",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "20:15",
      "arr": "20:40",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "MARINO | Piazza Matteotti",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "20:30",
      "arr": "20:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "20:50",
      "arr": "21:15",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:30",
      "arr": "21:53",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:30",
      "arr": "21:48",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:30",
      "arr": "21:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "22:15",
      "arr": "22:38",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "22:15",
      "arr": "22:32",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "22:15",
      "arr": "22:43",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "22:30",
      "arr": "22:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "23:30",
      "arr": "23:53",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "23:30",
      "arr": "23:47",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "23:30",
      "arr": "23:58",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "ROCCA DI PAPA | Piazza della Repubblica",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    }
  ],
  "grottaferrata_anagnina": [
    {
      "dep": "04:58",
      "arr": "05:25",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:09",
      "arr": "05:31",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:12",
      "arr": "05:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "05:22",
      "arr": "05:43",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:26",
      "arr": "05:45",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:27",
      "arr": "05:55",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "05:39",
      "arr": "06:00",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:42",
      "arr": "06:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "05:43",
      "arr": "06:04",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "05:47",
      "arr": "06:20",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "05:57",
      "arr": "06:18",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:02",
      "arr": "06:30",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:05",
      "arr": "06:25",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:09",
      "arr": "06:31",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:12",
      "arr": "06:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "06:13",
      "arr": "06:35",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:27",
      "arr": "06:51",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:35",
      "arr": "06:56",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:37",
      "arr": "07:05",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:57",
      "arr": "07:28",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:59",
      "arr": "07:26",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:02",
      "arr": "07:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:06",
      "arr": "07:45",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:07",
      "arr": "08:00",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:08",
      "arr": "07:45",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:08",
      "arr": "07:55",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:21",
      "arr": "07:48",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:29",
      "arr": "07:58",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:32",
      "arr": "08:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "07:33",
      "arr": "08:02",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:38",
      "arr": "08:11",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:42",
      "arr": "08:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "07:53",
      "arr": "08:22",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:54",
      "arr": "08:39",
      "origin": "VELLETRI | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:57",
      "arr": "08:33",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:07",
      "arr": "08:35",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "08:12",
      "arr": "08:45",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:12",
      "arr": "08:50",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:12",
      "arr": "08:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:18",
      "arr": "08:51",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:19",
      "arr": "08:50",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:38",
      "arr": "09:08",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:42",
      "arr": "09:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "08:47",
      "arr": "09:23",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:47",
      "arr": "09:20",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:49",
      "arr": "09:20",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:57",
      "arr": "09:29",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:04",
      "arr": "09:30",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:07",
      "arr": "09:55",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:08",
      "arr": "09:54",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:15",
      "arr": "09:46",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:19",
      "arr": "10:00",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:32",
      "arr": "09:59",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:32",
      "arr": "10:00",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "09:32",
      "arr": "10:05",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:42",
      "arr": "10:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:48",
      "arr": "10:17",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:12",
      "arr": "10:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "10:28",
      "arr": "10:57",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:40",
      "arr": "11:03",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:42",
      "arr": "11:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "10:45",
      "arr": "11:12",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "10:45",
      "arr": "11:25",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:12",
      "arr": "11:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:40",
      "arr": "12:05",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:42",
      "arr": "12:15",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "11:43",
      "arr": "12:13",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:12",
      "arr": "12:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "12:25",
      "arr": "12:53",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "12:27",
      "arr": "12:55",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "12:32",
      "arr": "13:05",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:35",
      "arr": "13:03",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "12:42",
      "arr": "13:09",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:46",
      "arr": "13:16",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:50",
      "arr": "13:20",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:50",
      "arr": "13:12",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:52",
      "arr": "13:25",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:22",
      "arr": "13:49",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:30",
      "arr": "13:55",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:35",
      "arr": "14:06",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:37",
      "arr": "14:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "13:42",
      "arr": "14:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "13:44",
      "arr": "14:10",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:57",
      "arr": "14:24",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:59",
      "arr": "14:30",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:02",
      "arr": "14:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:19",
      "arr": "14:47",
      "origin": "COLLEFERRO | Via Latina (ITIS)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:22",
      "arr": "15:10",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:35",
      "arr": "15:01",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:39",
      "arr": "15:19",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:40",
      "arr": "15:09",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:42",
      "arr": "15:20",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:53",
      "arr": "15:33",
      "origin": "VELLETRI | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:10",
      "arr": "15:38",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:12",
      "arr": "15:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "15:17",
      "arr": "15:45",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "15:32",
      "arr": "16:05",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "15:40",
      "arr": "16:08",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:40",
      "arr": "16:06",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:42",
      "arr": "16:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:21",
      "arr": "16:47",
      "origin": "COLLEFERRO | Via Latina (ITIS)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:25",
      "arr": "16:51",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:27",
      "arr": "17:05",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:38",
      "arr": "17:04",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:38",
      "arr": "17:21",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:42",
      "arr": "17:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "16:43",
      "arr": "17:20",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "16:44",
      "arr": "17:11",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:57",
      "arr": "17:25",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:00",
      "arr": "17:28",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:15",
      "arr": "17:43",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:15",
      "arr": "17:41",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:17",
      "arr": "17:50",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:37",
      "arr": "18:15",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:38",
      "arr": "18:06",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:40",
      "arr": "18:05",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:09",
      "arr": "18:34",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:12",
      "arr": "18:55",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "18:27",
      "arr": "19:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:40",
      "arr": "19:20",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:50",
      "arr": "19:16",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:50",
      "arr": "19:15",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:57",
      "arr": "19:35",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:59",
      "arr": "19:24",
      "origin": "COLLEFERRO | Stazione FS",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:34",
      "arr": "19:59",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:42",
      "arr": "20:10",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:47",
      "arr": "20:15",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:57",
      "arr": "20:25",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "20:07",
      "arr": "20:36",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "20:07",
      "arr": "20:35",
      "origin": "MARINO | via FRATTI piazza Matteotti",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "20:12",
      "arr": "20:45",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "20:19",
      "arr": "20:43",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:12",
      "arr": "21:40",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "21:32",
      "arr": "22:00",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "21:38",
      "arr": "22:00",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:40",
      "arr": "22:04",
      "origin": "ROCCA DI PAPA | Piazza della Repubblica",
      "dest": "ROMA | Anagnina (Metro A)",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    }
  ],
  "grottaferrata_marino": [
    {
      "dep": "07:32",
      "arr": "07:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "CIAMPINO | Liceo Volterra",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:37",
      "arr": "07:52",
      "origin": "ROCCA PRIORA | Via Olmi (Chiesa)",
      "dest": "CIAMPINO | Liceo Volterra",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    }
  ],
  "grottaferrata_albano": [
    {
      "dep": "06:02",
      "arr": "06:25",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "06:07",
      "arr": "06:30",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "06:59",
      "arr": "07:21",
      "origin": "GROTTAFERRATA | Via Anagnina (bivio)",
      "dest": "ARICCIA | Palasport",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "06:59",
      "arr": "07:18",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:04",
      "arr": "07:26",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:32",
      "arr": "07:55",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:45",
      "arr": "08:06",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "07:52",
      "arr": "08:15",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:17",
      "arr": "08:40",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:22",
      "arr": "08:45",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:22",
      "arr": "08:45",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:34",
      "arr": "08:53",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "08:47",
      "arr": "09:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "08:57",
      "arr": "09:20",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "09:22",
      "arr": "09:45",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "09:42",
      "arr": "10:05",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "09:47",
      "arr": "10:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "09:54",
      "arr": "10:20",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:00",
      "arr": "10:22",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:09",
      "arr": "10:35",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:25",
      "arr": "10:47",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "10:57",
      "arr": "11:20",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    },
    {
      "dep": "11:14",
      "arr": "11:35",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:15",
      "arr": "11:37",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "11:47",
      "arr": "12:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "12:00",
      "arr": "12:23",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "12:47",
      "arr": "13:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "12:50",
      "arr": "13:13",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:04",
      "arr": "13:25",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "13:35",
      "arr": "13:58",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ROCCA DI PAPA | Via Frascati Via Gelsomini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:25",
      "arr": "14:48",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ARICCIA | Palasport",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:34",
      "arr": "14:55",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:40",
      "arr": "15:03",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "14:47",
      "arr": "15:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "14:59",
      "arr": "15:19",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:40",
      "arr": "16:03",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:47",
      "arr": "16:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "15:49",
      "arr": "16:09",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "15:55",
      "arr": "16:18",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:05",
      "arr": "16:28",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "16:47",
      "arr": "17:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "16:52",
      "arr": "17:15",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:09",
      "arr": "17:30",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:10",
      "arr": "17:34",
      "origin": "ROMA | Anagnina (Metro A)",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:12",
      "arr": "17:37",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:15",
      "arr": "17:37",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "17:47",
      "arr": "18:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "17:57",
      "arr": "18:20",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "18:02",
      "arr": "18:25",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "18:09",
      "arr": "18:34",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:33",
      "arr": "18:55",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:39",
      "arr": "19:04",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "18:47",
      "arr": "19:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": true
    },
    {
      "dep": "18:50",
      "arr": "19:12",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:08",
      "arr": "19:32",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:10",
      "arr": "19:31",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "19:32",
      "arr": "19:55",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:47",
      "arr": "20:10",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "19:51",
      "arr": "20:14",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "20:04",
      "arr": "20:24",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "VELLETRI | Stazione FS",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:10",
      "arr": "21:40",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": true,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:12",
      "arr": "21:35",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": false,
      "ridotto": true
    },
    {
      "dep": "21:20",
      "arr": "21:42",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": true,
      "sabato": false,
      "festivo": false,
      "ridotto": false
    },
    {
      "dep": "21:27",
      "arr": "21:50",
      "origin": "FRASCATI | Piazza Marconi",
      "dest": "ALBANO | Piazza Mazzini",
      "feriale": false,
      "sabato": false,
      "festivo": true,
      "ridotto": false
    }
  ]
};
