import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "./SideBar.module.scss";
import { ReactComponent as EngineeringCalculatorIco } from "../../assets/icons/engineering_calc_ico.svg";
import { ReactComponent as CurrencyConverterIco } from "../../assets/icons/currency_conv_ico.svg";
import { ReactComponent as VolumeConverterIco } from "../../assets/icons/volume_conv_ico.svg";
import { ReactComponent as LengthConverterIco } from "../../assets/icons/length_conv_ico.svg";
import { ReactComponent as CalculatorIco } from "../../assets/icons/calculator_ico.svg";
import { ReactComponent as WeightConverterIco } from "../../assets/icons/weight_conv_ico.svg";
import { ReactComponent as TemperatureConverterIco } from "../../assets/icons/temperature_conv_ico.svg";
import { ReactComponent as EnergyConverterIco } from "../../assets/icons/energy_conv_ico.svg";
import { ReactComponent as SquareConverterIco } from "../../assets/icons/square_conv_ico.svg";
import { ReactComponent as SpeedConverterIco } from "../../assets/icons/speed_conv_ico.svg";
import { ReactComponent as TimeConverterIco } from "../../assets/icons/time_conv_ico.svg";
import { ReactComponent as PowerConverterIco } from "../../assets/icons/power_conv_ico.svg";
import { ReactComponent as DataConverterIco } from "../../assets/icons/data_conv_ico.svg";
import { ReactComponent as PressureConverterIco } from "../../assets/icons/pressure_conv_ico.svg";
import { ReactComponent as AngleConverterIco } from "../../assets/icons/angle_conv_ico.svg";
import { CONVERTER_TYPES } from "../../utils/constants/converterTypes";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuCalcItems = [
    { path: "/", label: "Обычный", icon: <CalculatorIco /> },
    {
      path: "/scientificCalculator",
      label: "Инженерный",
      icon: <EngineeringCalculatorIco />,
    },
  ];

  const menuConvItems = [
    {
      path: "/converter",
      label: "Валюта",
      type: CONVERTER_TYPES.CURRENCY,
      icon: <CurrencyConverterIco />,
    },
    {
      path: "/converter",
      label: "Объем",
      type: CONVERTER_TYPES.VOLUME,
      icon: <VolumeConverterIco />,
    },
    {
      path: "/converter",
      label: "Длина",
      type: CONVERTER_TYPES.LENGTH,
      icon: <LengthConverterIco />,
    },
    {
      path: "/converter",
      label: "Вес и масса",
      type: CONVERTER_TYPES.WEIGHT,
      icon: <WeightConverterIco />,
    },
    {
      path: "/converter",
      label: "Температура",
      type: CONVERTER_TYPES.TEMPERATURE,
      icon: <TemperatureConverterIco />,
    },
    {
      path: "/converter",
      label: "Площадь",
      type: CONVERTER_TYPES.SQUARE,
      icon: <SquareConverterIco />,
    },
    {
      path: "/converter",
      label: "Скорость",
      type: CONVERTER_TYPES.SPEED,
      icon: <SpeedConverterIco />,
    },
    {
      path: "/converter",
      label: "Время",
      type: CONVERTER_TYPES.TIME,
      icon: <TimeConverterIco />,
    },
    {
      path: "/converter",
      label: "Мощность",
      type: CONVERTER_TYPES.POWER,
      icon: <PowerConverterIco />,
    },
    {
      path: "/converter",
      label: "Данные",
      type: CONVERTER_TYPES.DATA,
      icon: <DataConverterIco />,
    },
    {
      path: "/converter",
      label: "Давление",
      type: CONVERTER_TYPES.PRESSURE,
      icon: <PressureConverterIco />,
    },
    {
      path: "/converter",
      label: "Угол",
      type: CONVERTER_TYPES.ANGLE,
      icon: <AngleConverterIco />,
    },
    {
      path: "/converter",
      label: "Энергия",
      type: CONVERTER_TYPES.ENERGY,
      icon: <EnergyConverterIco />,
    },
  ];

  const handleConverterClick = (item) => {
    const url = `${item.path}?type=${item.type}`;
    navigate(url);
  };

  const isConverterActive = (type) => {
    const searchParams = new URLSearchParams(location.search);
    return searchParams.get("type") === type;
  };

  return (
    <div className={styles.sidebar}>
      <nav className={styles.nav}>
        <p className={styles.sectionTitle}>Калькулятор</p>
        {menuCalcItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`${styles.navItem} ${
              location.pathname === item.path ? styles.active : ""
            }`}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span className={styles.label}>{item.label}</span>
          </Link>
        ))}

        <p className={styles.sectionTitle}>Конвертер</p>
        {menuConvItems.map((item) => (
          <button
            key={item.type}
            onClick={() => handleConverterClick(item)}
            className={`${styles.navItem} ${
              isConverterActive(item.type) ? styles.active : ""
            }`}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span className={styles.label}>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className={styles.settingsBlock}>
        <span>Настройки</span>
      </div>
    </div>
  );
};

export default Sidebar;
