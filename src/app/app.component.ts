import { Component, VERSION } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  name = 'Angular ' + VERSION.major;
  data = [
    {
      userName: 'Drishti',
      comments: 'Yes',
      reply: [
        {
          userName: 'Amar',
          comments: 'Go to this place',
          reply: [
            {
              userName: 'Rahul',
              comments: 'Yes',
              reply: [],
            },
            {
              userName: 'Geeta',
              comments: 'Amazing Place',
              reply: [],
            },
          ],
        },
        {
          userName: 'Riddhi',
          comments: 'No',
          reply: [],
        },
      ],
    },
  ];
}
