export default function DonutChart({ datos, tamano = 160, grosor = 22 }) {
  const total = datos.reduce((acc, d) => acc + d.valor, 0);
  const radio = (tamano - grosor) / 2;
  const circunferencia = 2 * Math.PI * radio;
  let acumulado = 0;

  return (
    <svg width={tamano} height={tamano} viewBox={`0 0 ${tamano} ${tamano}`}>
      <g transform={`rotate(-90 ${tamano / 2} ${tamano / 2})`}>
        {total === 0 ? (
          <circle
            cx={tamano / 2}
            cy={tamano / 2}
            r={radio}
            fill="none"
            stroke="var(--ink-600)"
            strokeWidth={grosor}
          />
        ) : (
          datos.map((d) => {
            const frac = d.valor / total;
            const largo = frac * circunferencia;
            const dasharray = `${largo} ${circunferencia - largo}`;
            const offset = -acumulado * circunferencia;
            acumulado += frac;
            return (
              <circle
                key={d.etiqueta}
                cx={tamano / 2}
                cy={tamano / 2}
                r={radio}
                fill="none"
                stroke={d.color}
                strokeWidth={grosor}
                strokeDasharray={dasharray}
                strokeDashoffset={offset}
              />
            );
          })
        )}
      </g>
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="dona__total mono">
        {total}
      </text>
    </svg>
  );
}