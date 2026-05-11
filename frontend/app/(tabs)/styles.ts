import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  
  backgroundDecor: {
    ...StyleSheet.absoluteFillObject,
    position: 'absolute',
    zIndex: -1,
  },
  backgroundAccent: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 260,
    height: 260,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderRadius: 200,
    transform: [{ rotate: '18deg' }],
  },
  backgroundAccentSecondary: {
    position: 'absolute',
    bottom: -100,
    left: -40,
    width: 280,
    height: 280,
    backgroundColor: 'rgba(45, 212, 191, 0.15)',
    borderRadius: 220,
    transform: [{ rotate: '-10deg' }],
  },

  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 48,
    gap: 24,
  },

  header: {
    gap: 10,
  },

  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },

  badgeText: {
    color: '#bfdbfe',
    fontWeight: '700',
    letterSpacing: 0.5,
    fontSize: 13,
    textTransform: 'uppercase',
  },

  titulo: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.2,
    color: '#e2e8f0',
  },

  subtitulo: {
    fontSize: 16,
    lineHeight: 22,
    color: '#cbd5e1',
  },

  form: {
    marginBottom: 4,
    gap: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.5)',
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#0b1220',
    color: '#e2e8f0',
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 3,
  },

  card: {
    backgroundColor: '#0b1220',
    borderRadius: 18,
    padding: 22,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.25)',
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 5,
  },

  cardPositive: {
    backgroundColor: '#0f1f17',
    borderColor: 'rgba(52, 211, 153, 0.3)',
  },

  cardAlert: {
    backgroundColor: '#1a1111',
    borderColor: 'rgba(248, 113, 113, 0.3)',
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 6,
  },

  cardAccent: {
    width: 6,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#60a5fa',
  },

  cardAccentSuccess: {
    backgroundColor: '#34d399',
  },

  cardAccentAlert: {
    backgroundColor: '#f87171',
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#e2e8f0',
    letterSpacing: -0.1,
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 2,
  },

  alunoCard: {
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
    elevation: 4,
  },

  alunoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 6,
  },

  alunoNome: {
    fontWeight: '800',
    fontSize: 16,
    color: '#e2e8f0',
  },

  alunoInfo: {
    color: '#cbd5e1',
    marginTop: 4,
    lineHeight: 20,
  },

  alunoInfoWarning: {
    color: '#fca5a5',
  },

  alunoInfoSuccess: {
    color: '#4ade80',
  },

  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    backgroundColor: 'rgba(248, 113, 113, 0.12)',
  },

  deleteButtonText: {
    color: '#fca5a5',
    fontWeight: '700',
  },

  textoCentro: {
    textAlign: 'center',
    marginTop: 4,
    color: '#94a3b8',
    lineHeight: 20,
  },
});
