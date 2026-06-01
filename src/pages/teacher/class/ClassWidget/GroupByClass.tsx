import { useEffect, useState } from 'react';
import type { Team } from '@/types/studentManage';
import ClassWidgetActionBar from './ClassWidgetActionBar';
import ClassWidgetGroupedList, {
    type ClassWidgetGroup,
} from './ClassWidgetGroupedList';

interface GroupByClassProps {
    teams: Team[];
    selectedStudentId: number;
    onSelectStudent: (student: Team['students'][number]) => void;
}

const getInitialTeamsState = (teams: Team[], selectedStudentId: number) =>
    teams.map((team) => ({
        ...team,
        extended:
            selectedStudentId !== 0 &&
            team.students.some((student) => student.id === selectedStudentId),
    }));

const GroupByClass = ({
    teams,
    selectedStudentId,
    onSelectStudent,
}: GroupByClassProps) => {
    const [teamsState, setTeamsState] = useState<Team[]>(() =>
        getInitialTeamsState(teams, selectedStudentId),
    );
    const [viewSearchBar, setViewSearchBar] = useState(false);
    const [nameSearchKey, setNameSearchKey] = useState('');

    useEffect(() => {
        setTeamsState(getInitialTeamsState(teams, selectedStudentId));
    }, [teams, selectedStudentId]);

    const openSearchBar = () => {
        setViewSearchBar(true);
        setNameSearchKey('');
    };

    const closeSearchBar = () => {
        setViewSearchBar(false);
        setNameSearchKey('');
    };

    const extendTeam = (teamId: number) => {
        setTeamsState((prev) =>
            prev.map((team) =>
                team.teamId === teamId
                    ? { ...team, extended: !team.extended }
                    : team,
            ),
        );
    };

    const extendAll = () => {
        setTeamsState((prev) =>
            prev.map((team) => ({ ...team, extended: true })),
        );
    };

    const teamsToRender =
        nameSearchKey === ''
            ? teamsState
            : teamsState
                    .map((team) => {
                        const isTeamMatched =
                            team.name.includes(nameSearchKey) ||
                            team.teacherName.includes(nameSearchKey);
                        const filteredStudents = team.students.filter((student) =>
                            student.name.includes(nameSearchKey),
                        );

                        if (!isTeamMatched && filteredStudents.length === 0) {
                            return null;
                        }

                        return {
                            ...team,
                            students: isTeamMatched ? team.students : filteredStudents,
                            extended: true,
                        };
                    })
                    .filter(Boolean) as Team[];

    const teamGroups: ClassWidgetGroup<Team['students'][number]>[] = teamsToRender.map(
        (team) => ({
            id: team.teamId,
            label: team.name,
            count: team.studentNum,
            extended: team.extended,
            items: team.students,
        }),
    );

    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <ClassWidgetActionBar
                viewSearchBar={viewSearchBar}
                searchValue={nameSearchKey}
                searchPlaceholder="반 / 선생님 이름"
                onSearchChange={setNameSearchKey}
                onOpenSearch={openSearchBar}
                onCloseSearch={closeSearchBar}
                onExtendAll={extendAll}
            />

            <ClassWidgetGroupedList
                groups={teamGroups}
                selectedItemId={selectedStudentId}
                onToggleGroup={(groupId) => extendTeam(Number(groupId))}
                onSelectItem={(student) => onSelectStudent(student)}
            />
        </div>
    );
};

export default GroupByClass;