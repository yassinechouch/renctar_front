import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-faq-section',
  imports: [CommonModule, RouterModule],
  templateUrl: './faq-section.component.html',
  styleUrl: './faq-section.component.scss',
})
export class FaqSectionComponent {
  faqs = [
    { q: 'Comment puis-je réserver une voiture ?', a: 'Rendez-vous sur notre page d\'accueil, sélectionnez votre ville, choisissez un véhicule et suivez les étapes de réservation.', open: false },
    { q: 'Quels sont les documents nécessaires ?', a: 'Une pièce d\'identité valide, un permis de conduire en cours de validité et une carte de crédit pour la caution.', open: false },
    { q: 'Puis-je annuler ma réservation ?', a: 'Oui, vous pouvez annuler gratuitement jusqu\'à 24h avant la prise en charge.', open: false },
    { q: 'Comment devenir partenaire ?', a: 'Cliquez sur "Devenir partenaire" dans le menu, remplissez le formulaire et notre équipe vous contactera.', open: false }
  ];

  toggleFaq(faq: any) {
    faq.open = !faq.open;
  }
}
