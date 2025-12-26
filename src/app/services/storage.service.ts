import { Injectable } from '@angular/core';
import { Formateur } from '../models/formateur.model';
import { Formation } from '../models/formation.model';
import { Candidat } from '../models/candidat.model';
import { Session } from '../models/session.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly FORMATEURS_KEY = 'formateurs';
  private readonly FORMATIONS_KEY = 'formations';
  private readonly CANDIDATS_KEY = 'candidats';
  private readonly SESSIONS_KEY = 'sessions';

  constructor() {
    this.initializeData();
  }

  // Initialisation avec des données par défaut si le localStorage est vide
  private initializeData(): void {
    if (!localStorage.getItem(this.FORMATEURS_KEY)) {
      const formateurs: Formateur[] = [
        {
          id: '1',
          nom: 'Benjelloun',
          prenom: 'Karim',
          email: 'k.benjelloun@techexperts.ma',
          telephone: '0661234567',
          cin: 'K456789',
          photo: 'https://via.placeholder.com/150',
          cv: 'https://example.com/cv-karim.pdf',
          specialites: ['Cloud Computing', 'DevOps', 'Kubernetes', 'Docker', 'Azure']
        },
        {
          id: '2',
          nom: 'Alaoui',
          prenom: 'Nadia',
          email: 'n.alaoui@datascience.ma',
          telephone: '0662345678',
          cin: 'N789123',
          photo: 'https://via.placeholder.com/150',
          cv: 'https://example.com/cv-nadia.pdf',
          specialites: ['Intelligence Artificielle', 'Machine Learning', 'Python', 'Data Science', 'TensorFlow']
        },
        {
          id: '3',
          nom: 'Tazi',
          prenom: 'Mehdi',
          email: 'm.tazi@cybertech.ma',
          telephone: '0663456789',
          cin: 'M234567',
          photo: 'https://via.placeholder.com/150',
          cv: 'https://example.com/cv-mehdi.pdf',
          specialites: ['Cybersécurité', 'Ethical Hacking', 'Sécurité Réseau', 'Pentest']
        },
        {
          id: '4',
          nom: 'Fassi',
          prenom: 'Amina',
          email: 'a.fassi@webdev.ma',
          telephone: '0664567890',
          cin: 'A345678',
          photo: 'https://via.placeholder.com/150',
          cv: 'https://example.com/cv-amina.pdf',
          specialites: ['Développement Web', 'React', 'Node.js', 'TypeScript', 'MongoDB']
        }
      ];
      this.setFormateurs(formateurs);
    }

    if (!localStorage.getItem(this.FORMATIONS_KEY)) {
      const formations: Formation[] = [
        {
          id: '1',
          titre: 'DevOps et Cloud Computing avec Azure',
          description: 'Maîtrisez les pratiques DevOps et le déploiement d\'applications sur Microsoft Azure. Formation pratique avec CI/CD, Kubernetes et conteneurisation.',
          chargeHoraire: 45,
          programmePdf: 'https://example.com/programme-devops-azure.pdf',
          niveau: 'avancé' as any,
          categories: ['Cloud Computing', 'DevOps'],
          motsCles: ['azure', 'devops', 'kubernetes', 'docker', 'ci/cd', 'cloud']
        },
        {
          id: '2',
          titre: 'Intelligence Artificielle et Machine Learning',
          description: 'Apprenez à construire des modèles d\'IA et de ML avec Python, TensorFlow et scikit-learn. Projets réels inclus.',
          chargeHoraire: 60,
          programmePdf: 'https://example.com/programme-ia-ml.pdf',
          niveau: 'avancé' as any,
          categories: ['Intelligence Artificielle', 'Data Science'],
          motsCles: ['ia', 'machine learning', 'deep learning', 'python', 'tensorflow', 'data science']
        },
        {
          id: '3',
          titre: 'Cybersécurité et Ethical Hacking',
          description: 'Formation complète en sécurité informatique : tests d\'intrusion, sécurisation des réseaux et applications, conformité RGPD.',
          chargeHoraire: 50,
          programmePdf: 'https://example.com/programme-cybersecurite.pdf',
          niveau: 'intermédiaire' as any,
          categories: ['Cybersécurité', 'Réseau'],
          motsCles: ['cybersécurité', 'ethical hacking', 'pentest', 'sécurité', 'réseau']
        },
        {
          id: '4',
          titre: 'Développement Web Full Stack (MERN)',
          description: 'Créez des applications web complètes avec MongoDB, Express.js, React et Node.js. De zéro au déploiement.',
          chargeHoraire: 55,
          programmePdf: 'https://example.com/programme-mern.pdf',
          niveau: 'intermédiaire' as any,
          categories: ['Développement Web', 'Full Stack'],
          motsCles: ['mern', 'react', 'nodejs', 'mongodb', 'javascript', 'web', 'full stack']
        },
        {
          id: '5',
          titre: 'Data Science avec Python',
          description: 'Analyse de données, visualisation et statistiques avec Python, Pandas, NumPy et Matplotlib. Idéal pour débutants en data.',
          chargeHoraire: 40,
          programmePdf: 'https://example.com/programme-data-science.pdf',
          niveau: 'débutant' as any,
          categories: ['Data Science', 'Programmation'],
          motsCles: ['data science', 'python', 'pandas', 'numpy', 'analyse de données']
        },
        {
          id: '6',
          titre: 'Architecture Microservices avec Spring Boot',
          description: 'Concevez et déployez des architectures microservices modernes avec Spring Boot, Spring Cloud et Docker.',
          chargeHoraire: 48,
          programmePdf: 'https://example.com/programme-microservices.pdf',
          niveau: 'avancé' as any,
          categories: ['Architecture Logicielle', 'Backend'],
          motsCles: ['microservices', 'spring boot', 'java', 'architecture', 'api']
        }
      ];
      this.setFormations(formations);
    }

    if (!localStorage.getItem(this.CANDIDATS_KEY)) {
      this.setCandidats([]);
    }

    if (!localStorage.getItem(this.SESSIONS_KEY)) {
      const sessions: Session[] = [
        {
          id: '1',
          formationId: '1',
          formateurIds: ['1'],
          dateDebut: '2026-02-10',
          dateFin: '2026-03-15',
          description: 'Session intensive DevOps avec labs pratiques sur Azure. Certification incluse.',
          candidatsInscrits: [],
          maxInscrits: 15
        },
        {
          id: '2',
          formationId: '2',
          formateurIds: ['2'],
          dateDebut: '2026-03-01',
          dateFin: '2026-05-10',
          description: 'Formation IA & ML avec projets réels : reconnaissance d\'images, NLP et prédictions.',
          candidatsInscrits: [],
          maxInscrits: 15
        },
        {
          id: '3',
          formationId: '3',
          formateurIds: ['3'],
          dateDebut: '2026-02-20',
          dateFin: '2026-04-05',
          description: 'Formation cybersécurité avec exercices pratiques en environnement sécurisé.',
          candidatsInscrits: [],
          maxInscrits: 15
        },
        {
          id: '4',
          formationId: '4',
          formateurIds: ['4'],
          dateDebut: '2026-03-15',
          dateFin: '2026-05-20',
          description: 'Bootcamp Full Stack MERN : construisez 3 projets complets du début à la fin.',
          candidatsInscrits: [],
          maxInscrits: 15
        }
      ];
      this.setSessions(sessions);
    }
  }

  // FORMATEURS
  getFormateurs(): Formateur[] {
    const data = localStorage.getItem(this.FORMATEURS_KEY);
    return data ? JSON.parse(data) : [];
  }

  getFormateurById(id: string): Formateur | undefined {
    return this.getFormateurs().find(f => f.id === id);
  }

  setFormateurs(formateurs: Formateur[]): void {
    localStorage.setItem(this.FORMATEURS_KEY, JSON.stringify(formateurs));
  }

  addFormateur(formateur: Formateur): void {
    const formateurs = this.getFormateurs();
    formateur.id = this.generateId();
    formateurs.push(formateur);
    this.setFormateurs(formateurs);
  }

  updateFormateur(formateur: Formateur): void {
    const formateurs = this.getFormateurs();
    const index = formateurs.findIndex(f => f.id === formateur.id);
    if (index !== -1) {
      formateurs[index] = formateur;
      this.setFormateurs(formateurs);
    }
  }

  deleteFormateur(id: string): void {
    const formateurs = this.getFormateurs().filter(f => f.id !== id);
    this.setFormateurs(formateurs);
  }

  // FORMATIONS
  getFormations(): Formation[] {
    const data = localStorage.getItem(this.FORMATIONS_KEY);
    return data ? JSON.parse(data) : [];
  }

  getFormationById(id: string): Formation | undefined {
    return this.getFormations().find(f => f.id === id);
  }

  setFormations(formations: Formation[]): void {
    localStorage.setItem(this.FORMATIONS_KEY, JSON.stringify(formations));
  }

  addFormation(formation: Formation): void {
    const formations = this.getFormations();
    formation.id = this.generateId();
    formations.push(formation);
    this.setFormations(formations);
  }

  updateFormation(formation: Formation): void {
    const formations = this.getFormations();
    const index = formations.findIndex(f => f.id === formation.id);
    if (index !== -1) {
      formations[index] = formation;
      this.setFormations(formations);
    }
  }

  deleteFormation(id: string): void {
    const formations = this.getFormations().filter(f => f.id !== id);
    this.setFormations(formations);
  }

  searchFormations(keyword: string): Formation[] {
    const formations = this.getFormations();
    const lowerKeyword = keyword.toLowerCase();
    return formations.filter(f =>
      f.titre.toLowerCase().includes(lowerKeyword) ||
      f.description.toLowerCase().includes(lowerKeyword) ||
      f.motsCles.some(mc => mc.toLowerCase().includes(lowerKeyword))
    );
  }

  getFormationsByCategory(category: string): Formation[] {
    return this.getFormations().filter(f => f.categories.includes(category));
  }

  getAllCategories(): string[] {
    const formations = this.getFormations();
    const categoriesSet = new Set<string>();
    formations.forEach(f => f.categories.forEach(c => categoriesSet.add(c)));
    return Array.from(categoriesSet);
  }

  // CANDIDATS
  getCandidats(): Candidat[] {
    const data = localStorage.getItem(this.CANDIDATS_KEY);
    return data ? JSON.parse(data) : [];
  }

  getCandidatById(id: string): Candidat | undefined {
    return this.getCandidats().find(c => c.id === id);
  }

  setCandidats(candidats: Candidat[]): void {
    localStorage.setItem(this.CANDIDATS_KEY, JSON.stringify(candidats));
  }

  addCandidat(candidat: Candidat): void {
    const candidats = this.getCandidats();
    candidat.id = this.generateId();
    candidats.push(candidat);
    this.setCandidats(candidats);
  }

  updateCandidat(candidat: Candidat): void {
    const candidats = this.getCandidats();
    const index = candidats.findIndex(c => c.id === candidat.id);
    if (index !== -1) {
      candidats[index] = candidat;
      this.setCandidats(candidats);
    }
  }

  deleteCandidat(id: string): void {
    const candidats = this.getCandidats().filter(c => c.id !== id);
    this.setCandidats(candidats);
  }

  // SESSIONS
  getSessions(): Session[] {
    const data = localStorage.getItem(this.SESSIONS_KEY);
    return data ? JSON.parse(data) : [];
  }

  getSessionById(id: string): Session | undefined {
    return this.getSessions().find(s => s.id === id);
  }

  getSessionsByFormation(formationId: string): Session[] {
    return this.getSessions().filter(s => s.formationId === formationId);
  }

  setSessions(sessions: Session[]): void {
    localStorage.setItem(this.SESSIONS_KEY, JSON.stringify(sessions));
  }

  addSession(session: Session): void {
    const sessions = this.getSessions();
    session.id = this.generateId();
    session.maxInscrits = 15;
    session.candidatsInscrits = [];
    sessions.push(session);
    this.setSessions(sessions);
  }

  updateSession(session: Session): void {
    const sessions = this.getSessions();
    const index = sessions.findIndex(s => s.id === session.id);
    if (index !== -1) {
      sessions[index] = session;
      this.setSessions(sessions);
    }
  }

  deleteSession(id: string): void {
    const sessions = this.getSessions().filter(s => s.id !== id);
    this.setSessions(sessions);
  }

  inscrireCandidat(sessionId: string, nom: string, prenom: string, email: string): boolean {
    const sessions = this.getSessions();
    const session = sessions.find(s => s.id === sessionId);
    
    if (session && session.candidatsInscrits.length < session.maxInscrits) {
      session.candidatsInscrits.push({
        nom,
        prenom,
        email,
        dateInscription: new Date().toISOString()
      });
      this.setSessions(sessions);
      return true;
    }
    return false;
  }

  isSessionComplete(sessionId: string): boolean {
    const session = this.getSessionById(sessionId);
    return session ? session.candidatsInscrits.length >= session.maxInscrits : false;
  }

  // Génération d'ID unique
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }
}
