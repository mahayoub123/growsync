export const en = {
  'nav.menu': 'Menu', 'nav.general': 'General', 'nav.dashboard': 'Dashboard', 'nav.tasks': 'Task',
  'nav.calendar': 'Calendar', 'nav.analytics': 'Analytics', 'nav.team': 'Team', 'nav.settings': 'Settings',
  'nav.help': 'Help', 'nav.logout': 'Logout', 'nav.open': 'Open menu', 'nav.close': 'Close menu',

  'common.search': 'Search task', 'common.add': 'Add', 'common.cancel': 'Cancel', 'common.save': 'Save changes',
  'common.delete': 'Delete', 'common.loading': 'Loading…', 'common.name': 'Name', 'common.email': 'Email',
  'common.password': 'Password', 'common.status': 'Status', 'common.due': 'Due date', 'common.language': 'Language',
  'common.all': 'All', 'common.today': 'Today', 'common.addProject': 'Add Project', 'common.importData': 'Import Data',
  'common.projectName': 'Project name', 'common.notifications': 'Notifications', 'common.messages': 'Messages',

  'status.ended': 'Ended', 'status.running': 'Running', 'status.pending': 'Pending',
  'member.completed': 'Completed', 'member.inprogress': 'In Progress', 'member.pending': 'Pending',

  'dash.subtitle': 'Plan, prioritize, and accomplish your tasks with ease.',
  'dash.total': 'Total', 'dash.ended': 'Ended', 'dash.running': 'Running', 'dash.pending': 'Pending',
  'dash.onDiscuss': 'On discuss', 'dash.analytics': 'Project Analytics', 'dash.completed': 'Completed',
  'dash.upcoming': 'Upcoming Meetings', 'dash.noMeeting': 'No upcoming meetings', 'dash.startMeeting': 'Start Meeting',
  'dash.team': 'Team Collaboration', 'dash.addMember': 'Add Member', 'dash.workingOn': 'Working on',
  'dash.noTeam': 'No team members yet. Add the first one.', 'dash.tracker': 'Time Tracker',
  'dash.pause': 'Pause', 'dash.start': 'Start', 'dash.stop': 'Stop and reset',
  'dash.downloadTitle': 'Download Our Mobile App', 'dash.downloadText': 'Get easy in another way',
  'dash.download': 'Download', 'dash.importOk': 'tasks imported', 'dash.importFail': 'Import failed. Use a JSON file with a list of tasks.',
  'dash.open': 'Open',

  'tasks.title': 'Tasks', 'tasks.subtitle': 'Everything you are working on, in one list.', 'tasks.new': 'New task',
  'tasks.empty': 'No tasks match. Add a task to get started.', 'tasks.titleField': 'Task title',
  'calendar.title': 'Calendar', 'calendar.subtitle': 'Due dates and meetings at a glance.',
  'calendar.meeting': 'Meeting', 'calendar.prev': 'Previous month', 'calendar.next': 'Next month',
  'analytics.title': 'Analytics', 'analytics.subtitle': 'See how your projects are progressing.',
  'analytics.rate': 'Completion rate', 'analytics.byStatus': 'Tasks by status', 'analytics.weekly': 'Completed over the last 7 days',
  'team.title': 'Team', 'team.subtitle': 'People working on your projects.', 'team.memberName': 'Member name',
  'team.role': 'Role', 'team.task': 'Working on', 'team.remove': 'Remove member',
  'settings.title': 'Settings', 'settings.subtitle': 'Manage your profile and preferences.',
  'settings.profile': 'Profile', 'settings.saved': 'Changes saved',
  'help.title': 'Help', 'help.subtitle': 'Answers to common questions.',
  'help.q1': 'How do I add a project?', 'help.a1': 'Select Add Project on the dashboard, enter a name, and choose its status.',
  'help.q2': 'How do I import my tasks?', 'help.a2': 'Select Import Data on the dashboard and choose a JSON file with a list of tasks. Each task needs a title; status and due date are optional.',
  'help.q3': 'How do I switch the language?', 'help.a3': 'Use the EN / DE switch in the top bar or choose a language in Settings.',
  'help.contact': 'Still stuck? Write to us at',

  'auth.login': 'Log in', 'auth.signup': 'Sign up', 'auth.welcome': 'Welcome back',
  'auth.loginSub': 'Log in to continue to your dashboard.', 'auth.createTitle': 'Create your account',
  'auth.createSub': 'Start planning your projects in minutes.', 'auth.noAccount': 'No account yet?',
  'auth.haveAccount': 'Already have an account?', 'auth.fullName': 'Full name', 'auth.passwordHint': 'At least 6 characters',
  'auth.tagline': 'Plan, prioritize, and accomplish your tasks with ease.',

  'err.invalid_input': 'Check your details and try again.', 'err.email_taken': 'This email is already registered.',
  'err.invalid_credentials': 'Email or password is incorrect.', 'err.network': 'Cannot reach the server. Try again shortly.',
  'err.unauthorized': 'Your session has expired. Log in again.',
} as const;

export type Key = keyof typeof en;

export const de: Record<Key, string> = {
  'nav.menu': 'Menü', 'nav.general': 'Allgemein', 'nav.dashboard': 'Dashboard', 'nav.tasks': 'Aufgaben',
  'nav.calendar': 'Kalender', 'nav.analytics': 'Analysen', 'nav.team': 'Team', 'nav.settings': 'Einstellungen',
  'nav.help': 'Hilfe', 'nav.logout': 'Abmelden', 'nav.open': 'Menü öffnen', 'nav.close': 'Menü schließen',

  'common.search': 'Aufgabe suchen', 'common.add': 'Hinzufügen', 'common.cancel': 'Abbrechen', 'common.save': 'Änderungen speichern',
  'common.delete': 'Löschen', 'common.loading': 'Wird geladen…', 'common.name': 'Name', 'common.email': 'E-Mail',
  'common.password': 'Passwort', 'common.status': 'Status', 'common.due': 'Fälligkeitsdatum', 'common.language': 'Sprache',
  'common.all': 'Alle', 'common.today': 'Heute', 'common.addProject': 'Projekt hinzufügen', 'common.importData': 'Daten importieren',
  'common.projectName': 'Projektname', 'common.notifications': 'Benachrichtigungen', 'common.messages': 'Nachrichten',

  'status.ended': 'Beendet', 'status.running': 'Laufend', 'status.pending': 'Ausstehend',
  'member.completed': 'Abgeschlossen', 'member.inprogress': 'In Arbeit', 'member.pending': 'Ausstehend',

  'dash.subtitle': 'Plane, priorisiere und erledige deine Aufgaben mühelos.',
  'dash.total': 'Gesamt', 'dash.ended': 'Beendet', 'dash.running': 'Laufend', 'dash.pending': 'Ausstehend',
  'dash.onDiscuss': 'In Klärung', 'dash.analytics': 'Projektanalyse', 'dash.completed': 'Abgeschlossen',
  'dash.upcoming': 'Nächste Meetings', 'dash.noMeeting': 'Keine anstehenden Meetings', 'dash.startMeeting': 'Meeting starten',
  'dash.team': 'Teamarbeit', 'dash.addMember': 'Mitglied hinzufügen', 'dash.workingOn': 'Arbeitet an',
  'dash.noTeam': 'Noch keine Teammitglieder. Füge das erste hinzu.', 'dash.tracker': 'Zeiterfassung',
  'dash.pause': 'Pausieren', 'dash.start': 'Starten', 'dash.stop': 'Stoppen und zurücksetzen',
  'dash.downloadTitle': 'Lade unsere Mobile-App herunter', 'dash.downloadText': 'Einfach unterwegs arbeiten',
  'dash.download': 'Herunterladen', 'dash.importOk': 'Aufgaben importiert', 'dash.importFail': 'Import fehlgeschlagen. Nutze eine JSON-Datei mit einer Aufgabenliste.',
  'dash.open': 'Öffnen',

  'tasks.title': 'Aufgaben', 'tasks.subtitle': 'Alles, woran du arbeitest, in einer Liste.', 'tasks.new': 'Neue Aufgabe',
  'tasks.empty': 'Keine passenden Aufgaben. Füge eine Aufgabe hinzu, um zu starten.', 'tasks.titleField': 'Aufgabentitel',
  'calendar.title': 'Kalender', 'calendar.subtitle': 'Fristen und Meetings auf einen Blick.',
  'calendar.meeting': 'Meeting', 'calendar.prev': 'Vorheriger Monat', 'calendar.next': 'Nächster Monat',
  'analytics.title': 'Analysen', 'analytics.subtitle': 'So kommen deine Projekte voran.',
  'analytics.rate': 'Abschlussquote', 'analytics.byStatus': 'Aufgaben nach Status', 'analytics.weekly': 'Abgeschlossen in den letzten 7 Tagen',
  'team.title': 'Team', 'team.subtitle': 'Menschen, die an deinen Projekten arbeiten.', 'team.memberName': 'Name des Mitglieds',
  'team.role': 'Rolle', 'team.task': 'Arbeitet an', 'team.remove': 'Mitglied entfernen',
  'settings.title': 'Einstellungen', 'settings.subtitle': 'Verwalte dein Profil und deine Präferenzen.',
  'settings.profile': 'Profil', 'settings.saved': 'Änderungen gespeichert',
  'help.title': 'Hilfe', 'help.subtitle': 'Antworten auf häufige Fragen.',
  'help.q1': 'Wie füge ich ein Projekt hinzu?', 'help.a1': 'Wähle im Dashboard „Projekt hinzufügen“, gib einen Namen ein und lege den Status fest.',
  'help.q2': 'Wie importiere ich meine Aufgaben?', 'help.a2': 'Wähle im Dashboard „Daten importieren“ und lade eine JSON-Datei mit einer Aufgabenliste hoch. Jede Aufgabe braucht einen Titel; Status und Fälligkeitsdatum sind optional.',
  'help.q3': 'Wie wechsle ich die Sprache?', 'help.a3': 'Nutze den EN / DE-Schalter in der oberen Leiste oder wähle die Sprache in den Einstellungen.',
  'help.contact': 'Noch Fragen? Schreib uns an',

  'auth.login': 'Anmelden', 'auth.signup': 'Registrieren', 'auth.welcome': 'Willkommen zurück',
  'auth.loginSub': 'Melde dich an, um zu deinem Dashboard zu gelangen.', 'auth.createTitle': 'Konto erstellen',
  'auth.createSub': 'Plane deine Projekte in wenigen Minuten.', 'auth.noAccount': 'Noch kein Konto?',
  'auth.haveAccount': 'Schon ein Konto?', 'auth.fullName': 'Vollständiger Name', 'auth.passwordHint': 'Mindestens 6 Zeichen',
  'auth.tagline': 'Plane, priorisiere und erledige deine Aufgaben mühelos.',

  'err.invalid_input': 'Prüfe deine Angaben und versuche es erneut.', 'err.email_taken': 'Diese E-Mail ist bereits registriert.',
  'err.invalid_credentials': 'E-Mail oder Passwort ist falsch.', 'err.network': 'Der Server ist nicht erreichbar. Versuche es gleich noch einmal.',
  'err.unauthorized': 'Deine Sitzung ist abgelaufen. Melde dich erneut an.',
};

export const dictionaries = { en, de } as const;
