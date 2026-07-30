import { Link } from "react-router-dom";

type TripCardProps = {
  title: string;
  destination: string;
  progress: number;
  id: string;
};

export default function TripCard({
  id,
  title,
  destination,
  progress,
}: TripCardProps) {
  return (
    <Link
      to={`/trip/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="trip-card">
        <div className="trip-top">
          <div>
            <h2>{title}</h2>
            <p>{destination}</p>
          </div>

          <span>{progress}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Link>
  );
}