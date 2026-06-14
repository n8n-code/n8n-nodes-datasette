import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DatasetteApi implements ICredentialType {
        name = 'N8nDevDatasetteApi';

        displayName = 'Datasette API';

        icon: Icon = { light: 'file:../nodes/Datasette/datasette.svg', dark: 'file:../nodes/Datasette/datasette.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://datasette.local',
                        required: true,
                        placeholder: 'http://datasette.local',
                        description: 'The base URL of your Datasette API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
