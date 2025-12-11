import { main } from '@components/tags';
import { movieService } from '@services/movie.service';

import { BaseComponent } from './components/base-component';
import { header } from './components/header/header';
import { MovieListPage } from './pages/movie-list';

export default class PageWrapperComponent extends BaseComponent {
  constructor() {
    super(
      {
        className: 'page-wrapper',
      },
      header(),
      main({ className: 'main' }, MovieListPage(movieService)),
    );
  }
}
