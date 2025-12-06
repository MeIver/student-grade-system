import { Grade } from '../models/Grade';
import { Student } from '../models/Student';

export class GradeService {
    private grades: Grade[] = [];
    
    // 长方法示例
    async addGrade(studentId: number, course: string, score: number): Promise<Grade> {
        if (!studentId || studentId <= 0) throw new Error('学生ID无效');
        if (!course) throw new Error('课程名称不能为空');
        if (score < 0 || score > 100) throw new Error('分数必须在0-100之间');
        
        const grade = new Grade();
        grade.id = this.grades.length + 1;
        grade.studentId = studentId;
        grade.course = course;
        grade.score = score;
        grade.date = new Date();
        
        // 计算等级
        if (score >= 90) grade.level = 'A';
        else if (score >= 80) grade.level = 'B';
        else if (score >= 70) grade.level = 'C';
        else if (score >= 60) grade.level = 'D';
        else grade.level = 'F';
        
        this.grades.push(grade);
        
        // 发送通知
        this.sendGradeNotification(studentId, course, score);
        
        // 更新统计
        this.updateStatistics(studentId, score);
        
        return grade;
    }
    
    // 重复的验证逻辑
    validateGradeData(data: any): string[] {
        const errors: string[] = [];
        if (!data.studentId) errors.push('学生ID不能为空');
        if (!data.course) errors.push('课程不能为空');
        if (data.score < 0 || data.score > 100) errors.push('分数无效');
        return errors;
    }
    
    // 不应该在GradeService中
    sendGradeNotification(studentId: number, course: string, score: number): void {
        console.log(`发送成绩通知: 学生 ${studentId} 的 ${course} 课程成绩为 ${score}`);
    }
    
    // 不应该在GradeService中
    updateStatistics(studentId: number, score: number): void {
        console.log(`更新统计信息: 学生 ${studentId} 成绩 ${score}`);
    }
}