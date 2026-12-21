import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

import { GavCard } from './components/gav-card';
import {
  CardConfig,
  CARDS_CONFIG,
  EXTERNAL_CONFIG,
  HIDDEN_CONFIG,
  TOOLS_CONFIG,
} from './home.config';

interface CardsConfig {
  tools: CardConfig[];
  original: CardConfig[];
  external: CardConfig[];
  hidden: CardConfig[];
}

@Component({
  imports: [RouterLink, GavCard],
  selector: 'gav-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  cardsConfig: CardsConfig = {
    tools: TOOLS_CONFIG,
    original: CARDS_CONFIG,
    external: EXTERNAL_CONFIG,
    hidden: HIDDEN_CONFIG,
  };

  constructor() {
    inject(Meta).updateTag({
      name: 'description',
      content: 'Multi-purpose app for writings, tracking, and other stuff',
    });
  }
}
