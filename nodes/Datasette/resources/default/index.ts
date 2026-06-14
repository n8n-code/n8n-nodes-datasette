import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Query",
					"value": "Query",
					"action": "Execute a SQLite SQL query against the content database",
					"description": "Accepts SQLite SQL query, returns JSON. Does not allow PRAGMA statements.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/content.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /content.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query"
					]
				}
			}
		},
		{
			"displayName": "SQL",
			"name": "sql",
			"required": true,
			"description": "The SQL query to be executed",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sql",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query"
					]
				}
			}
		},
		{
			"displayName": "Shape",
			"name": "_shape",
			"required": true,
			"description": "The shape of the response data. Must be \"array\"",
			"default": "array",
			"type": "options",
			"options": [
				{
					"name": "Array",
					"value": "array"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "_shape",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Query"
					]
				}
			}
		},
];
