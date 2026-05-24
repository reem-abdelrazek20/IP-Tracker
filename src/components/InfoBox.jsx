import "../Styles/box.css";

export default function InfoBox({ data }) {
  return (
    <div className="box">
      <div className="info-container">

        <div className="inf">
          <h4>IP ADDRESS</h4>
          <p>{data?.ip || "—"}</p>
        </div>

        <div className="inf">
          <h4>LOCATION</h4>
          <p>
            {data?.location?.city || "—"}, {data?.location?.country || ""}
          </p>
        </div>

        <div className="inf">
          <h4>TIMEZONE</h4>
          <p>UTC {data?.location?.timezone || "—"}</p>
        </div>

        <div className="inf">
          <h4>ISP</h4>
          <p>{data?.isp || "—"}</p>
        </div>

      </div>
    </div>
  );
}