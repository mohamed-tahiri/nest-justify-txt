import { JustifyService } from './justify.service';

describe('JustifyService', () => {
  let service: JustifyService;

  beforeEach(() => {
    service = new JustifyService();
  });

  it('chaque ligne (sauf la dernière) doit faire exactement 80 caractères', () => {
    const text =
      'Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n’avais pas le temps de me dire: «Je m’endors.»';
    const result = service.justifyText(text);
    const lines = result.split('\n');

    // On vérifie toutes les lignes sauf la dernière
    for (let i = 0; i < lines.length - 1; i++) {
      expect(lines[i].length).toBe(80);
    }
  });

  it("doit retourner une chaîne vide si l'entrée est vide", () => {
    expect(service.justifyText('')).toBe('');
    expect(service.justifyText('   ')).toBe('');
  });
});
