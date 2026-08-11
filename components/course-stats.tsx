type CourseStat = {
  id: "weeks" | "hours" | "placement";
  label: string;
  value?: string;
};

const courseStats: readonly CourseStat[] = [
  { id: "weeks", label: "Weeks", value: "12" },
  { id: "hours", label: "Total Hours", value: "120 hrs" },
  { id: "placement", label: "Placement Support" },
];

export function CourseStats() {
  return (
    <section className="course-stats" aria-labelledby="course-stats-heading">
      <h2 id="course-stats-heading" className="sr-only">
        Course details
      </h2>
      <dl className="course-stats__list">
        {courseStats.map((stat) => (
          <div key={stat.id} className={`course-stats__item course-stats__item--${stat.id}`}>
            <dt>{stat.label}</dt>
            {stat.value ? <dd>{stat.value}</dd> : null}
          </div>
        ))}
      </dl>
    </section>
  );
}
