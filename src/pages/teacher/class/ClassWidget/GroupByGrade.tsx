import { useEffect, useState } from 'react';
import type { Grade, Student } from '@/types/studentManage';
import ClassWidgetActionBar from './ClassWidgetActionBar';
import ClassWidgetGroupedList, {
    type ClassWidgetGroup,
} from './ClassWidgetGroupedList';

interface GroupByGradeProps {
    grades: Grade[];
    selectedStudentId: number;
    onSelectStudent: (student: Student, grade: string) => void;
}

const getInitialGradesState = (grades: Grade[], selectedStudentId: number) =>
    grades.map((grade) => ({
        ...grade,
        extended:
            selectedStudentId !== 0 &&
            grade.students.some((student) => student.id === selectedStudentId),
    }));

const GroupByGrade = ({
    grades,
    selectedStudentId,
    onSelectStudent,
}: GroupByGradeProps) => {
    const [gradesState, setGradesState] = useState<Grade[]>(() =>
        getInitialGradesState(grades, selectedStudentId),
    );
    const [viewSearchBar, setViewSearchBar] = useState(false);
    const [nameSearchKey, setNameSearchKey] = useState('');

    useEffect(() => {
        setGradesState(getInitialGradesState(grades, selectedStudentId));
    }, [grades, selectedStudentId]);

    const openSearchBar = () => {
        setViewSearchBar(true);
        setNameSearchKey('');
    };

    const closeSearchBar = () => {
        setViewSearchBar(false);
        setNameSearchKey('');
    };

    const extendGrade = (gradeName: string) => {
        setGradesState((prev) =>
            prev.map((grade) =>
                grade.grade === gradeName
                    ? { ...grade, extended: !grade.extended }
                    : grade,
            ),
        );
    };

    const extendAll = () => {
        setGradesState((prev) =>
            prev.map((grade) => ({ ...grade, extended: true })),
        );
    };

    const gradesToRender =
        nameSearchKey === ''
            ? gradesState
            : gradesState
                    .map((grade) => {
                        const filteredStudents = grade.students.filter((student) =>
                            student.name.includes(nameSearchKey),
                        );

                        if (filteredStudents.length === 0) {
                            return null;
                        }

                        return {
                            ...grade,
                            students: filteredStudents,
                            extended: true,
                        };
                    })
                    .filter(Boolean) as Grade[];

    const gradeGroups: ClassWidgetGroup<Student>[] = gradesToRender.map((grade) => ({
        id: grade.grade,
        label: grade.grade,
        count: grade.students.length,
        extended: grade.extended,
        items: grade.students,
    }));

    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <ClassWidgetActionBar
                viewSearchBar={viewSearchBar}
                searchValue={nameSearchKey}
                searchPlaceholder="학생 이름"
                onSearchChange={setNameSearchKey}
                onOpenSearch={openSearchBar}
                onCloseSearch={closeSearchBar}
                onExtendAll={extendAll}
            />

            <ClassWidgetGroupedList
                groups={gradeGroups}
                selectedItemId={selectedStudentId}
                onToggleGroup={(groupId) => extendGrade(String(groupId))}
                onSelectItem={(student, group) => onSelectStudent(student, group.label)}
            />
        </div>
    );
};

export default GroupByGrade;