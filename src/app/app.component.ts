import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

declare global {
  interface Window {
    CKEDITOR: any;
    '@wiris/mathtype-ckeditor5': any;
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
  title = 'CKEditor 5 CDN + MathType Angular Demo';
  
  @ViewChild('editor', { static: false }) editorElement!: ElementRef;
  
  ngAfterViewInit() {
    // Wait for scripts to load before initializing
    this.waitForScripts().then(() => {
      this.initializeEditor();
    });
  }

  private waitForScripts(): Promise<void> {
    return new Promise((resolve) => {
      const checkScripts = () => {
        if (window.CKEDITOR && window['@wiris/mathtype-ckeditor5']) {
          resolve();
        } else {
          setTimeout(checkScripts, 100);
        }
      };
      checkScripts();
    });
  }

  private initializeEditor() {
    const { 
      ClassicEditor, 
      Essentials, 
      Paragraph, 
      Bold, 
      Italic, 
      Font,
      Heading,
      List,
      Link,
      Undo
    } = window.CKEDITOR;

    ClassicEditor
      .create(this.editorElement.nativeElement, {
        licenseKey: 'YOUR_CKEDITOR5_LICENSE_KEY_HERE', // !!! Replace with your actual license key
        plugins: [
          Essentials,
          Paragraph,
          Bold,
          Italic,
          Font,
          Heading,
          List,
          Link,
          Undo,
          window['@wiris/mathtype-ckeditor5'].default
        ],
        toolbar: [
          'heading',
          '|',
          'bold',
          'italic',
          '|',
          'numberedList',
          'bulletedList',
          '|',
          'MathType',
          'ChemType',
          '|',
          'link',
          '|',
          'undo',
          'redo'
        ],
        mathTypeParameters: {
          editorParameters: {
            language: 'en'
          },
          // Uncomment and configure the following block to connect to your local MathType service URI
          //   serviceProviderProperties: {
          //     URI: 'http://localhost:8080/pluginwiris_engine/app/configurationjs',
          //     server: 'java',
          //   },
          // },
        }
      })
      .then((editor: any) => {
        console.log('Editor was initialized', editor);
      })
      .catch((error: any) => {
        console.error('There was a problem initializing the editor:', error);
      });
  }
}
