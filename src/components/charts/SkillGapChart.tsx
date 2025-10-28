// src/components/charts/SkillGapChart.tsx
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface SkillGapChartProps {
  userSkills: string[];
  requiredSkills: string[];
}

export function SkillGapChart({ userSkills, requiredSkills }: SkillGapChartProps) {
  // Calculate skill coverage for each required skill
  const skillData = requiredSkills.map(skill => {
    const hasSkill = userSkills.some(
      userSkill => userSkill.toLowerCase() === skill.toLowerCase()
    );
    return {
      skill,
      coverage: hasSkill ? 100 : 0
    };
  });

  const data = {
    labels: skillData.map(s => s.skill),
    datasets: [
      {
        label: 'Skill Coverage (%)',
        data: skillData.map(s => s.coverage),
        backgroundColor: skillData.map(s => 
          s.coverage === 100 
            ? 'rgba(34, 197, 94, 0.8)'  // Green for acquired
            : 'rgba(249, 115, 22, 0.8)' // Orange for missing
        ),
        borderColor: skillData.map(s => 
          s.coverage === 100 
            ? 'rgb(34, 197, 94)'
            : 'rgb(249, 115, 22)'
        ),
        borderWidth: 2,
        borderRadius: 8,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold' as const
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context: any) {
            return context.parsed.y === 100 
              ? '✓ You have this skill' 
              : '✗ Skill gap - Need to learn';
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value: any) {
            return value + '%';
          },
          font: {
            size: 12
          }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        ticks: {
          font: {
            size: 12,
            weight: '500' as const
          }
        },
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="h-80">
      <Bar data={data} options={options} />
    </div>
  );
}