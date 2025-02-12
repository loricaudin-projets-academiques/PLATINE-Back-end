import { Request, Response } from 'express';
import { StudyReportService } from '@/api/services/grade/studyReport.service';

export class StudyReportController {

    generateStudyReport = async (req: Request, res: Response) => {
        try {
            const service = new StudyReportService();
            const fileData = req.body;

            const zipBuffer = await service.generateReports(fileData);

            res.setHeader('Content-Type', 'application/zip');
            res.setHeader('Content-Disposition', 'attachment; filename="reports.zip"');
            res.send(zipBuffer);
        } catch (error) {
            console.error('Controller error:', error);
            res.status(500).json({
                message: 'Error generating reports',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}
