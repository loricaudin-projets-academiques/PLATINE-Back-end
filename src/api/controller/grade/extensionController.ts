import {ExtensionService} from '@/api/services/grade/extension.service';

export class ExtensionController {
    constructor(private extensionService: ExtensionService) { }

    createExtension = async (req: any, res: any) => {
        const extensionData = req.body;

        try {
            const newExtension = await this.extensionService.create(extensionData);
            res.status(200).json(newExtension);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create extension' });
        }
    }

    getAll = async (req: any, res: any) => {
        const allExtensions = await this.extensionService.findAll();
        res.status(200).json(allExtensions);
    }
}