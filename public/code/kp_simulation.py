import numpy as np
import matplotlib.pyplot as plt

# ============================================================
# Physical constants
# ============================================================

g = 9.81
L = 1.0

# ============================================================
# Simulation parameters
# ============================================================

dt = 0.0005
t_max = 10.0
N = int(t_max / dt)

# ============================================================
# Differential equation system
# z = [theta, angular velocity]
# ============================================================

def F(t, z, A, omega):
    theta, v = z

    dtheta_dt = v

    dv_dt = -((g - A * omega**2 * np.cos(omega * t)) / L) * np.sin(theta)

    return np.array([dtheta_dt, dv_dt])

# ============================================================
# RK4 integrator step
# ============================================================

def rk4_step(t, z, dt, A, omega):

    k1 = F(t, z, A, omega)

    k2 = F(t + dt / 2, z + dt * k1 / 2, A, omega)

    k3 = F(t + dt / 2, z + dt * k2 / 2, A, omega)

    k4 = F(t + dt, z + dt * k3, A, omega)

    return z + (dt / 6) * (k1 + 2*k2 + 2*k3 + k4)

# ============================================================
# Simulation function
# ============================================================

def simulate(theta0, v0, A, omega):

    t = np.zeros(N)
    theta = np.zeros(N)
    v = np.zeros(N)

    z = np.array([theta0, v0], dtype=float)

    theta[0] = z[0]
    v[0] = z[1]

    for n in range(N - 1):

        z = rk4_step(t[n], z, dt, A, omega)

        t[n + 1] = t[n] + dt
        theta[n + 1] = z[0]
        v[n + 1] = z[1]

    return t, theta, v

# ============================================================
# FIGURE 2:
# Main comparison
# ============================================================

# Normal pendulum
t1, theta1, v1 = simulate(
    theta0=0.2,
    v0=0.0,
    A=0.0,
    omega=0.0
)

# Inverted pendulum without driving
t2, theta2, v2 = simulate(
    theta0=np.pi + 0.1,
    v0=0.0,
    A=0.0,
    omega=0.0
)

# Inverted pendulum with strong driving
t3, theta3, v3 = simulate(
    theta0=np.pi + 0.1,
    v0=0.0,
    A=0.08,
    omega=80.0
)

plt.figure(figsize=(10, 5))

plt.plot(
    t1,
    theta1,
    label=r"Normal Pendulum ($A=0,\ \theta_0=0.2$)"
)

plt.plot(
    t2,
    theta2,
    label=r"Inverted Without Driving ($A=0,\ \theta_0=\pi+0.1$)"
)

plt.plot(
    t3,
    theta3,
    label=r"Inverted With Strong Driving ($A=0.08,\ \omega=80$)"
)

plt.axhline(
    0,
    linestyle="--",
    linewidth=1,
    label=r"$\theta = 0$"
)

plt.axhline(
    np.pi,
    linestyle="--",
    linewidth=1,
    label=r"$\theta = \pi$"
)

plt.xlabel("Time (s)")
plt.ylabel(r"Angle $\theta$ (rad)")
plt.title("Kapitza Pendulum Dynamics")

plt.legend()
plt.grid(True)
plt.tight_layout()

plt.savefig("figure2_kapitza_comparison.png", dpi=300)

# ============================================================
# FIGURE 3:
# Weak vs strong driving near inverted equilibrium
# ============================================================

# Weak driving
t4, theta4, v4 = simulate(
    theta0=np.pi + 0.1,
    v0=0.0,
    A=0.03,
    omega=40.0
)

# Strong driving
t5, theta5, v5 = simulate(
    theta0=np.pi + 0.1,
    v0=0.0,
    A=0.08,
    omega=80.0
)

plt.figure(figsize=(10, 5))

plt.plot(
    t4,
    theta4,
    label=r"Weak Driving ($A=0.03,\ \omega=40$)"
)

plt.plot(
    t5,
    theta5,
    label=r"Strong Driving ($A=0.08,\ \omega=80$)"
)

plt.axhline(
    np.pi,
    linestyle="--",
    linewidth=1,
    label=r"$\theta = \pi$"
)

plt.xlabel("Time (s)")
plt.ylabel(r"Angle $\theta$ (rad)")
plt.title("Stabilization of the Inverted Equilibrium")

plt.legend()
plt.grid(True)
plt.tight_layout()

plt.savefig("figure3_weak_vs_strong.png", dpi=300)

print("Saved figure2_kapitza_comparison.png")
print("Saved figure3_weak_vs_strong.png")

# ============================================================
# FIGURE 4:
# Zoomed strong-driving oscillation around inverted equilibrium
# ============================================================

plt.figure(figsize=(10, 5))

plt.plot(
    t3,
    theta3,
    label=r"Strong Driving ($A=0.08,\ \omega=80,\ \theta_0=\pi+0.1$)"
)

plt.axhline(
    np.pi,
    linestyle="--",
    linewidth=1,
    label=r"$\theta = \pi$"
)

# Zoom in to show the high-frequency oscillations clearly

plt.xlabel("Time (s)")
plt.ylabel(r"Angle $\theta$ (rad)")
plt.title("Zoomed View of Stabilized Inverted Oscillation")

plt.legend(loc="upper right")
plt.grid(True)
plt.tight_layout()

plt.savefig("figure4_strong_driving_zoom.png", dpi=300)

print("Saved figure4_strong_driving_zoom.png")