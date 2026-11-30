import { Link } from 'react-router-dom';
import { Trophy, ListOrdered } from 'lucide-react';

const columns = [['played', 'P', 'Main'], ['win', 'W', 'Menang'], ['draw', 'D', 'Seri'], ['lose', 'L', 'Kalah'], ['gf', 'GF', 'Gol masuk'], ['ga', 'GA', 'Gol kemasukan'], ['gd', 'GD', 'Selisih gol'], ['points', 'Pts', 'Poin']];

// Use the same response and order as /league-table. Never infer missing scores.
export default function HomeStandings({ standings, loading }) {
  const complete = Array.isArray(standings) && standings.length > 0 && standings.every(row =>
    row?.team?.id && row.team?.name && columns.every(([key]) => row[key] !== null && row[key] !== undefined && row[key] !== '' && Number.isFinite(Number(row[key])))
  );
  if (loading || !complete) return <div className="season-standing-empty" role="status">
    <ListOrdered size={32} aria-hidden="true"/>
    <h3>{loading ? 'Memuat klasemen' : 'Klasemen belum tersedia'}</h3>
    <p>{loading ? 'Menyiapkan ringkasan kompetisi.' : 'Data klasemen belum lengkap. Ringkasan akan tampil saat data tersedia.'}</p>
  </div>;

  return <>
    <p className="season-table-hint" id="standings-scroll-hint">Geser tabel untuk melihat seluruh statistik.</p>
    <div className="season-table-scroll" tabIndex={0} role="region" aria-label="Tabel klasemen akhir" aria-describedby="standings-scroll-hint">
      <table className="season-table">
        <caption className="sr-only">Klasemen akhir Musim 1 2026, sesuai urutan dari halaman Klasemen.</caption>
        <thead><tr><th scope="col" className="position">Pos</th><th scope="col" className="club">Klub</th>{columns.map(([key, short, full]) => <th key={key} scope="col"><abbr title={full}>{short}</abbr></th>)}</tr></thead>
        <tbody>{standings.map((row, index) => <tr key={row.team.id} className={index < 3 ? `podium-row podium-row-${index + 1}` : ''}>
          <td className="position"><span>{index === 0 && <Trophy size={15} aria-label="Juara"/>}{index + 1}</span></td>
          <th scope="row" className="club"><Link to={'/teams/' + row.team.id}>{row.team.logo ? <img src={row.team.logo} alt="" width="32" height="32" loading="lazy" onError={event => { event.currentTarget.style.visibility = 'hidden'; }}/> : <span className="season-team-initial" aria-hidden="true">{row.team.name.slice(0, 2).toUpperCase()}</span>}<span>{row.team.name}</span></Link></th>
          {columns.map(([key]) => <td key={key} className={key === 'points' ? 'points' : ''}>{key === 'gd' && row[key] > 0 ? '+' : ''}{row[key]}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </>;
}
