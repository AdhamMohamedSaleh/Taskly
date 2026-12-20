import { Avatar } from '@/shared/ui/avatar';
import { RoleBadge } from '@/features/members/components/role-badge';
import type { ProjectMember } from '@/features/members/types/member';

const COLUMNS = 'sm:grid sm:grid-cols-[minmax(0,1fr)_32.6%]';

export function MembersList({ members }: { members: ProjectMember[] }) {
  return (
    <div className="mx-auto w-full px-4 sm:max-w-[60.9%] sm:overflow-hidden sm:rounded-lg sm:border-2 sm:border-sidebar sm:bg-background-alt sm:px-0 sm:shadow-xs 2xl:max-w-[36.65%]">
      <div
        className={`hidden bg-highlight-soft/30 px-8 py-5 text-caption text-text-secondary ${COLUMNS}`}
      >
        <span>MEMBER</span>
        <span className="pl-8">ROLE</span>
      </div>

      <ul className="flex flex-col gap-3 sm:gap-0">
        {members.map((member) => {
          const displayName =
            member.name?.trim() || member.email || 'Unknown member';

          return (
            <li
              key={member.id}
              className={`flex items-center justify-between gap-4 rounded-lg border border-sidebar bg-background-alt p-4 sm:rounded-none sm:border-0 sm:border-t sm:border-highlight-pale sm:px-8 sm:py-5 ${COLUMNS}`}
            >
              <div className="flex min-w-0 items-center gap-4">
                <Avatar name={displayName} />
                <div className="flex min-w-0 flex-col">
                  <p className="truncate text-label-md text-primary-deep">
                    {displayName}
                  </p>
                  {member.email ? (
                    <p className="truncate text-caption-2 text-text-secondary sm:text-body-sm-2">
                      {member.email}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="shrink-0 sm:pl-8">
                <RoleBadge role={member.role} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
